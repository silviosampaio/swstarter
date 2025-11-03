import PgBoss from "pg-boss";

let bossInstance: PgBoss | null = null;

export async function getQueueInstance(): Promise<PgBoss> {
  if (bossInstance) {
    return bossInstance;
  }

  const connectionString =
    process.env.DATABASE_URL || "postgresql://localhost:5432/lawnstarter";

  bossInstance = new PgBoss({
    connectionString,
    schema: "pgboss",
  });

  bossInstance.on("error", (error) => {
    console.error("PgBoss error:", error);
  });

  await bossInstance.start();

  return bossInstance;
}

export async function stopQueue(): Promise<void> {
  if (bossInstance) {
    await bossInstance.stop();
    bossInstance = null;
  }
}

export async function isQueueHealthy(): Promise<boolean> {
  try {
    const boss = await getQueueInstance();
    return boss !== null;
  } catch (error) {
    console.error("Queue health check failed:", error);
    return false;
  }
}
