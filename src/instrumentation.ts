import type { Instrumentation } from "next";
import { logEvent } from "@/server/log";

/**
 * Errors that escape pages, route handlers and server actions (WI-002). Handled API errors never reach this
 * hook: `errorResponse` and `runAction` log those. Headers and the query string are left out because they carry
 * session cookies and single-use tokens.
 */
export const onRequestError: Instrumentation.onRequestError = (err, request, context) => {
  logEvent("error", "error.request", {
    method: request.method,
    path: request.path.split("?")[0],
    routePath: context.routePath,
    routeType: context.routeType,
    error: err,
  });
};
