/**
 * Cloudflare Pages Function: GET /api/route-news
 * Retrieves route news from the OryxGate announcements API.
 */

import { fetchAnnouncementsFeed } from "./announcements.js";

export async function onRequestGet(context) {
  return fetchAnnouncementsFeed(context, "route_news");
}