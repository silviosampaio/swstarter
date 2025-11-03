import postgres from "postgres";

function extractDbName(connectionString: string): string {
  try {
    const url = new URL(connectionString);
    return url.pathname.slice(1);
  } catch {
    return "lawnstarter";
  }
}

function getAdminConnectionString(originalConnection: string): string {
  try {
    const url = new URL(originalConnection);
    url.pathname = "/postgres";
    return url.toString();
  } catch {
    return "postgresql://localhost:5432/postgres";
  }
}

export async function ensureDatabaseExists(
  connectionString: string
): Promise<void> {
  const dbName = extractDbName(connectionString);
  const adminConnectionString = getAdminConnectionString(connectionString);

  let adminSql = postgres(adminConnectionString, {
    max: 1,
    connect_timeout: 10,
  });

  try {
    const result = await adminSql`
      SELECT 1 FROM pg_database WHERE datname = ${dbName}
    `;

    if (result.length === 0) {
      await adminSql.unsafe(`CREATE DATABASE ${dbName}`);
    }
  } catch (error) {
    console.error("Failed to ensure database exists:", error);
    // Don't throw - if we can't create it, maybe it already exists or we'll get a better error later
  } finally {
    await adminSql.end();
  }
}
