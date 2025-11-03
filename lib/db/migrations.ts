import sql from "./db";
import { ensureDatabaseExists } from "./ensure-database";
import { SCHEMA_SQL } from "./schema";

export async function runMigrations() {
  try {
    const connectionString =
      process.env.DATABASE_URL || "postgresql://localhost:5432/lawnstarter";
    await ensureDatabaseExists(connectionString);
    await sql.unsafe(SCHEMA_SQL);
    return true;
  } catch (error) {
    throw error;
  }
}
