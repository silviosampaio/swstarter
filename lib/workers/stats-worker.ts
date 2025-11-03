import PgBoss from "pg-boss";
import { getQueueInstance } from "../queue";
import { EventType } from "../queue/events";
import { recomputeStats } from "../services/stats";
import cron, { ScheduledTask } from "node-cron";

let cronTask: ScheduledTask | null = null;

function scheduleStatsRecompute(boss: PgBoss): ScheduledTask {
  return cron.schedule(
    "*/5 * * * *",
    async () => {
      try {
        await boss.send(EventType.STATS_RECOMPUTE, {
          timestamp: new Date().toISOString(),
        });
      } catch (error) {
        console.error("Failed to queue stats recompute:", error);
      }
    },
    {
      timezone: "UTC",
    }
  );
}

export async function startStatsWorker(): Promise<void> {
  try {
    const boss = await getQueueInstance();

    await boss.createQueue(EventType.STATS_RECOMPUTE);

    await boss.work(EventType.STATS_RECOMPUTE, async () => {
      try {
        await recomputeStats();
      } catch (error) {
        throw error;
      }
    });

    cronTask = scheduleStatsRecompute(boss);

    await boss.send(EventType.STATS_RECOMPUTE, {
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    throw error;
  }
}

export async function stopStatsWorker(): Promise<void> {
  if (cronTask) {
    cronTask.stop();
    cronTask = null;
    console.log("Stats worker stopped");
  }
}
