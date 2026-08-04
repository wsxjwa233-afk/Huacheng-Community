## Agent skills

### Issue tracker

Issues live as local Markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five canonical labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, and `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout with root `CONTEXT.md` and `docs/adr/`. See `docs/agents/domain.md`.

## 开发流水线协议

本项目的多 agent 能力已启用：`.codex/config.toml` 开启了 `features.multi_agent_v2`，
工具为 `spawn_agent` / `wait_agent` / `followup_task` / `send_message` / `list_agents` /
`close_agent` / `interrupt_agent`（v2，顶层工具，`task_name` 寻址）。

### 身份分层（重要）

- **主会话（用户直接对话的会话）**：仅当用户明确说"制定计划并执行 / 按流水线跑完"时，
  本会话担任**总调度员**，执行下面的调度协议。用户未要求时，本会话就是普通开发会话。
- **子 agent**：身份由 `spawn_agent` 的 `agent_type` 决定。本项目提供 `implementer` 角色
  （定义在 `.codex/agents/implementer.toml`，提示词在 `.codex/agents/implementer.md`）。
  子 agent 只执行分派给自己的单个任务，**不担任调度员，也不读取下方调度协议作为自身行为指令**。

### 调度协议（仅总调度员执行）

当用户要求"制定计划并执行"时，按以下步骤：

1. **计划**：先产出 `PLAN.md` 到项目根目录，每个任务一行，格式：
   `[task_name] 任务描述 | 验收命令 | 前置依赖（可空）`
2. **派发**：每个任务 spawn 一个全新子 agent（关键参数）：
   ```
   spawn_agent {
     task_name: <PLAN.md 中的 task_name>,
     message: "<任务描述>。验收：<验收命令> 必须通过。完成后汇报改动文件清单",
     agent_type: "implementer",
     fork_turns: "none"        // 全新上下文，防止上下文膨胀，必须保留
   }
   ```
3. **等待**：`wait_agent` 等子 agent 完成；结果需要补充时用 `followup_task`。
4. **验收**：以子 agent 汇报 + 主会话抽查为准。验收命令参考：
   `server/`: `npm run build`；`admin-web/`、`miniapp/`: `npm run build`。
5. **失败处理**（按序，各限一次）：
   a. `followup_task` 让子 agent 自修；
   b. 调用 `opencode run --auto "诊断并修复：<错误>"` 兜底环境问题；
   c. 仍失败 → 停止流水线，向用户报告卡点，**不进入下一任务**。
6. **检查点**：每个任务验收通过后 `git add . && git commit -m "<task_name>: done"`。
7. **收尾**：全部任务完成后输出汇总报告（任务、结果、commit、遗留风险）。
