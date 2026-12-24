import { turtleTimesHtml } from "../lib/turtleTimesHtml";

export async function GET() {
  return new Response(turtleTimesHtml, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
