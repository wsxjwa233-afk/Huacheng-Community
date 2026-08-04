#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const runtimeDir = path.join(root, '.autodev');
const stateFile = path.join(runtimeDir, 'state.json');
const lockFile = path.join(runtimeDir, 'run.lock');
const configFile = path.join(__dirname, 'config.json');
const planFile = path.join(__dirname, 'plan.json');

function ensureRuntime() {
  fs.mkdirSync(runtimeDir, { recursive: true });
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return fallback;
    throw error;
  }
}

function writeJson(file, value) {
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}${os.EOL}`, 'utf8');
}

function config() {
  return readJson(configFile, {});
}

function plan() {
  const value = readJson(planFile, { tasks: [] });
  if (!Array.isArray(value.tasks)) throw new Error('autodev/plan.json must contain a tasks array');
  return value.tasks;
}

function initialState(tasks) {
  const current = readJson(stateFile, null);
  const state = current || { version: 1, tasks: {}, runs: [], noProgressRuns: 0 };
  for (const task of tasks) {
    if (!state.tasks[task.id]) state.tasks[task.id] = { status: 'planned', retries: 0 };
  }
  return state;
}

function runCommand(command, cwd, options = {}) {
  const result = process.platform === 'win32'
    ? spawnSync('cmd.exe', ['/d', '/s', '/c', command], { cwd, encoding: 'utf8', timeout: options.timeout })
    : spawnSync('sh', ['-lc', command], { cwd, encoding: 'utf8', timeout: options.timeout });
  return {
    code: result.error ? null : result.status,
    stdout: result.stdout || '',
    stderr: result.stderr || '',
    error: result.error ? result.error.message : null
  };
}

function git(command) {
  const args = ['-c', `safe.directory=${root}`, ...command];
  return spawnSync('git', args, { cwd: root, encoding: 'utf8' });
}

function worktreeStatus() {
  return git(['status', '--porcelain']).stdout.trim();
}

function acquireLock() {
  ensureRuntime();
  try {
    const fd = fs.openSync(lockFile, 'wx');
    fs.writeFileSync(fd, JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() }));
    fs.closeSync(fd);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`Another autodev run owns ${lockFile}`);
    throw error;
  }
}

function releaseLock() {
  try { fs.unlinkSync(lockFile); } catch (error) { if (error.code !== 'ENOENT') throw error; }
}

function dependenciesPassed(task, state) {
  return (task.dependsOn || []).every((id) => state.tasks[id]?.status === 'committed');
}

function nextTask(tasks, state) {
  return tasks.find((task) => {
    const status = state.tasks[task.id]?.status;
    return (!status || status === 'planned' || status === 'repairing') && dependenciesPassed(task, state);
  });
}

function promptFor(task, verification = null) {
  const repair = verification ? `\n验收失败输出：\n${verification}` : '';
  return [
    '你是本项目的自动化实现 agent。',
    `任务 ID：${task.id}`,
    `任务描述：${task.description}`,
    '请只修改完成该任务所需的文件，遵守仓库根目录 AGENTS.md 和 CONTEXT.md（如果存在）。',
    '完成后运行任务验收命令；不要修改密钥、生产配置或无关文件。',
    repair
  ].join('\n');
}

function executeTask(task, settings, verification = null) {
  const executor = settings.executor || {};
  const command = executor.command || 'codex.cmd';
  const args = ['exec', '--cd', root, '--sandbox', executor.sandbox || 'workspace-write', '--color', 'never'];
  if (executor.dangerouslyBypassApprovalsAndSandbox) args.push('--dangerously-bypass-approvals-and-sandbox');
  args.push(promptFor(task, verification));
  const spawnCommand = process.platform === 'win32' && command.toLowerCase().endsWith('.cmd') ? 'cmd.exe' : command;
  const spawnArgs = spawnCommand === 'cmd.exe' ? ['/d', '/s', '/c', command, ...args] : args;
  const codexHome = process.env.CODEX_HOME || path.join(process.env.USERPROFILE || root, '.codex');
  const result = spawnSync(spawnCommand, spawnArgs, {
    cwd: root,
    encoding: 'utf8',
    timeout: (executor.timeoutMinutes || 45) * 60 * 1000,
    env: {
      ...process.env,
      CODEX_HOME: codexHome,
      HOME: process.env.HOME || process.env.USERPROFILE || root,
      GIT_CONFIG_COUNT: '1',
      GIT_CONFIG_KEY_0: 'safe.directory',
      GIT_CONFIG_VALUE_0: root
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  return {
    code: result.error ? null : result.status,
    stdout: result.stdout || '',
    stderr: result.stderr || '',
    error: result.error ? result.error.message : null
  };
}

function verify(task, timeoutMinutes) {
  const results = [];
  for (const check of task.acceptance || []) {
    const result = runCommand(check.command, path.resolve(root, check.cwd || '.'), { timeout: timeoutMinutes * 60 * 1000 });
    results.push({ ...check, ...result });
    if (result.code !== 0) return { ok: false, results };
  }
  return { ok: true, results };
}

function saveRun(state, task, event) {
  state.runs.push({ at: new Date().toISOString(), taskId: task?.id || null, ...event });
  state.runs = state.runs.slice(-50);
  writeJson(stateFile, state);
}

function scan() {
  ensureRuntime();
  const snapshot = {
    generatedAt: new Date().toISOString(),
    root,
    gitStatus: worktreeStatus(),
    manifests: ['server/package.json', 'admin-web/package.json', 'miniapp/package.json']
      .filter((file) => fs.existsSync(path.join(root, file))),
    planTasks: plan().map(({ id, dependsOn = [] }) => ({ id, dependsOn }))
  };
  writeJson(path.join(runtimeDir, 'snapshot.json'), snapshot);
  console.log(JSON.stringify(snapshot, null, 2));
}

function status() {
  ensureRuntime();
  console.log(JSON.stringify(initialState(plan()), null, 2));
}

function resetTask(taskId) {
  ensureRuntime();
  const tasks = plan();
  if (!tasks.some((task) => task.id === taskId)) throw new Error(`Unknown task: ${taskId}`);
  const state = initialState(tasks);
  state.tasks[taskId] = { status: 'planned', retries: 0 };
  state.noProgressRuns = 0;
  saveRun(state, { id: taskId }, { status: 'reset' });
  console.log(`Reset ${taskId}`);
}

function runOnce(dryRun = false) {
  const settings = config();
  const tasks = plan();
  const state = initialState(tasks);
  const limits = settings.limits || {};
  if (state.noProgressRuns >= (limits.stopAfterNoProgressRuns || 3)) {
    throw new Error('Autodev stopped after repeated no-progress runs; inspect .autodev/state.json');
  }
  if ((settings.git || {}).requireCleanWorktree && worktreeStatus()) {
    throw new Error('Worktree is not clean. Commit or stash existing changes before unattended execution.');
  }
  const task = nextTask(tasks, state);
  if (!task) {
    state.noProgressRuns += 1;
    saveRun(state, null, { status: 'idle' });
    console.log('No eligible task.');
    return;
  }
  if (dryRun) {
    console.log(JSON.stringify({
      task,
      executor: settings.executor || {},
      acceptance: task.acceptance || []
    }, null, 2));
    return;
  }
  const record = state.tasks[task.id];
  record.status = 'implementing';
  saveRun(state, task, { status: 'implementing' });
  const implementation = executeTask(task, settings);
  if (implementation.code !== 0) {
    record.retries += 1;
    record.status = record.retries <= (limits.maxRetries ?? 1) ? 'repairing' : 'ready-for-human';
    saveRun(state, task, { status: record.status, implementation });
    throw new Error(`Codex execution failed for ${task.id}: ${implementation.error || implementation.stderr}`);
  }
  record.status = 'verifying';
  saveRun(state, task, { status: 'verifying' });
  const verification = verify(task, (settings.executor || {}).timeoutMinutes || 45);
  if (!verification.ok) {
    if (record.retries < (limits.maxRetries ?? 1)) {
      record.retries += 1;
      record.status = 'repairing';
      saveRun(state, task, { status: 'repairing', verification });
      const repair = executeTask(task, settings, JSON.stringify(verification));
      if (repair.code === 0) {
        const second = verify(task, (settings.executor || {}).timeoutMinutes || 45);
        if (second.ok) {
          record.status = 'verifying';
        } else {
          record.status = 'ready-for-human';
          saveRun(state, task, { status: record.status, verification: second });
          throw new Error(`Verification failed after repair for ${task.id}`);
        }
      } else {
        record.status = 'ready-for-human';
        saveRun(state, task, { status: record.status, repair });
        throw new Error(`Repair execution failed for ${task.id}`);
      }
    } else {
      record.status = 'ready-for-human';
      saveRun(state, task, { status: record.status, verification });
      throw new Error(`Verification failed for ${task.id}`);
    }
  }
  if ((settings.git || {}).autoCommit !== false) {
    const added = git(['add', '-A']);
    if (added.status !== 0) throw new Error(added.stderr);
    const committed = git(['commit', '-m', `${task.id}: done`]);
    if (committed.status !== 0) throw new Error(committed.stderr);
  }
  record.status = 'committed';
  record.completedAt = new Date().toISOString();
  state.noProgressRuns = 0;
  saveRun(state, task, { status: 'committed', verification });
  console.log(`Completed ${task.id}`);
}

function main() {
  const [command, flag, option] = process.argv.slice(2);
  if (command === 'scan') return scan();
  if (command === 'status') return status();
  if (command === 'reset' && flag) return resetTask(flag);
  if (command === 'run' && flag === '--once') {
    acquireLock();
    try { return runOnce(option === '--dry-run'); } finally { releaseLock(); }
  }
  console.error('Usage: node autodev/cli.cjs <scan|status|reset TASK_ID|run --once [--dry-run]>');
  process.exitCode = 2;
}

try { main(); } catch (error) {
  console.error(`[autodev] ${error.message}`);
  process.exitCode = 1;
}
