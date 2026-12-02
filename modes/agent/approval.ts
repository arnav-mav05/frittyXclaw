import type { ActionTracker } from "./action-tracker";
import type { ActionLog } from "./types";

export async function runApprovalFlow(tracker:ActionTracker):Promise<boolean>{
    return true;
}