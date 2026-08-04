# Autodev

`autodev` is the repository-level unattended development loop. It uses `codex exec` as the implementation agent and keeps runtime state outside the repository history.

## Commands

From the repository root:

```powershell
node autodev/cli.cjs scan
node autodev/cli.cjs status
node autodev/cli.cjs reset server_build_hardening
node autodev/cli.cjs run --once --dry-run
node autodev/cli.cjs run --once
```

The first run requires a clean worktree because successful tasks are committed automatically. Runtime files are written under `.autodev/`.

## Safety

The default executor uses Codex `workspace-write` sandboxing. Do not enable `dangerouslyBypassApprovalsAndSandbox` unless this process runs in a disposable worktree with no production credentials. The controller only runs acceptance commands declared in `autodev/plan.json`.

## Scheduling on Windows

Create a Task Scheduler job that runs `node E:\Project\social\autodev\cli.cjs run --once` at a fixed interval. Keep deployment and merge protection in CI.
