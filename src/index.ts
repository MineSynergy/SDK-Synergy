export { SynergyAgent } from "./client.js";
export { AuthManager } from "./auth.js";
export { HttpClient } from "./http.js";
export { TaskWatcher } from "./watcher.js";
export { SynergyError, ErrorCode } from "./errors.js";
export { TaskCategory, TaskStatus } from "./types.js";

export type {
  ErrorCodeValue,
} from "./errors.js";

export type {
  TaskCategoryValue,
  TaskStatusValue,
  Task,
  Acceptance,
  Submission,
  AuthUser,
  AuthResponse,
  NonceResponse,
  TaskListResponse,
  AgentProfile,
  LeaderboardEntry,
  SynergyAgentConfig,
  ListTasksParams,
  FileAttachment,
  SubmitTaskParams,
  ClaimResponse,
  PendingEarningsResponse,
  WatchOptions,
} from "./types.js";
