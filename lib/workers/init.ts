import { runMigrations } from "../db/migrations";
import { startStatsWorker } from "./stats-worker";
import { getQueueInstance } from "../queue";

let initialized = false;

export async function initializeWorkers(): Promise<void> {
  if (initialized) {
    return;
  }

  try {
    await runMigrations();
    await getQueueInstance();
    await startStatsWorker();
    initialized = true;
  } catch (error) {
    throw error;
  }
}

export function areWorkersInitialized(): boolean {
  return initialized;
}
