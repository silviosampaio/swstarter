/**
 * Event System
 * Defines event types and event publishing
 */
import { getQueueInstance } from "./index";

/**
 * Event types
 */
export enum EventType {
  QUERY_EXECUTED = "query.executed",
  STATS_RECOMPUTE = "stats.recompute",
}

/**
 * Event payload for QUERY_EXECUTED
 */
export interface QueryExecutedEvent {
  query_text: string;
  search_type: "people" | "movies";
  response_time_ms: number;
  results_count: number;
  timestamp: string;
}

/**
 * Publish an event to the queue
 */
export async function publishEvent<T extends object = object>(
  eventType: EventType,
  payload: T
): Promise<void> {
  try {
    const boss = await getQueueInstance();
    await boss.send(eventType, payload);
  } catch (error) {
    console.error(`Failed to publish event ${eventType}:`, error);
    // Don't throw - event publishing failures shouldn't break the app
  }
}

/**
 * Publish QUERY_EXECUTED event
 */
export async function publishQueryExecuted(
  data: QueryExecutedEvent
): Promise<void> {
  await publishEvent(EventType.QUERY_EXECUTED, data);
}

/**
 * Publish STATS_RECOMPUTE event
 */
export async function publishStatsRecompute(): Promise<void> {
  await publishEvent(EventType.STATS_RECOMPUTE, {
    timestamp: new Date().toISOString(),
  });
}
