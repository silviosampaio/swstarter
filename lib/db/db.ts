import postgres from "postgres";

const connectionString =
  process.env.DATABASE_URL || "postgresql://localhost:5432/lawnstarter";

const sql = postgres(connectionString, {
  max: 10,
  idle_timeout: 20,
  connect_timeout: 10,
});

export default sql;

export async function checkConnection() {
  try {
    await sql`SELECT 1`;
    return true;
  } catch (error) {
    console.error("Database connection failed:", error);
    return false;
  }
}

export async function closeConnection() {
  await sql.end();
}
