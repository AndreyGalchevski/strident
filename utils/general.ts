import type { Temporal } from "temporal-polyfill";

export function formatDate(instant: Temporal.Instant): string {
  return instant.toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
}

export function formatTime(instant: Temporal.Instant): string {
  return instant.toLocaleString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}
