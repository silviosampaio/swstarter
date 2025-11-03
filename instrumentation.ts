/**
 * Next.js Instrumentation Hook
 * Runs once when the server starts
 * Used to initialize background workers and queue system
 */

export async function register() {
  // Only run on server side
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { initializeWorkers } = await import("./lib/workers/init");

    try {
      await initializeWorkers();
    } catch (error) {
      console.error("Failed to initialize workers on startup:", error);
      // Don't throw - allow the app to start even if workers fail
    }
  }
}
