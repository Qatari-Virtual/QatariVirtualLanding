/**
 * Cloudflare Pages Function: GET /api/announcements
 * Retrieves normalized announcements from OryxGate.
 *
 * Required Cloudflare Pages environment variables:
 * - ORYXGATE_BASE_URL
 * - ORYXGATE_API_TOKEN
 *
 * The API token is used only by this server-side function.
 */

function jsonResponse(body, status = 200, cacheControl = "no-store") {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": cacheControl,
    },
  });
}

function normalizePost(post) {
  const author = post?.author || {};

  return {
    id: String(post?.id ?? ""),
    title: String(post?.title ?? ""),
    body: String(post?.body ?? ""),
    author: {
      name: author.name || "Qatari Virtual Staff",
      avatar: author.avatar || "/images/Logo2.png",
      role: author.role || "Staff Announcement",
    },
    timestamp: post?.publishedAt || "",
    editedTimestamp: post?.editedAt || null,
    images: Array.isArray(post?.images) ? post.images : [],
    embeds: Array.isArray(post?.embeds) ? post.embeds : [],
    reactions: Array.isArray(post?.reactions) ? post.reactions : [],
    discordUrl: post?.discordUrl || "",
    pinned: Boolean(post?.pinned),
  };
}

export async function fetchAnnouncementsFeed(context, feed = "announcements") {
  const { env } = context;
  const baseUrl = env.ORYXGATE_BASE_URL?.trim().replace(/\/+$/, "");
  const apiToken = env.ORYXGATE_API_TOKEN?.trim();

  if (!baseUrl || !apiToken) {
    return jsonResponse({
      configured: false,
      posts: [],
      message: "The OryxGate announcements connection is not configured.",
    });
  }

  if (feed !== "announcements" && feed !== "route_news") {
    return jsonResponse({
      configured: false,
      posts: [],
      error: "Invalid announcement feed.",
    }, 400);
  }

  try {
    const endpoint = new URL(`${baseUrl}/api/v1/announcements`);
    endpoint.searchParams.set("feed", feed);
    endpoint.searchParams.set("limit", "25");

    const response = await fetch(endpoint.toString(), {
      headers: {
        Authorization: `Bearer ${apiToken}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      console.error(`OryxGate announcements API returned ${response.status}`);
      return jsonResponse({
        configured: false,
        posts: [],
        error: `OryxGate returned status ${response.status}.`,
      }, 502);
    }

    const result = await response.json();

    if (result?.success !== true || !Array.isArray(result?.data?.posts)) {
      console.error("OryxGate returned an invalid announcements response.");
      return jsonResponse({
        configured: false,
        posts: [],
        error: "OryxGate returned an invalid response.",
      }, 502);
    }

    return jsonResponse({
      configured: true,
      posts: result.data.posts.map(normalizePost),
      fetchedAt: new Date().toISOString(),
    }, 200, "public, s-maxage=3600, stale-while-revalidate=300");
  } catch (error) {
    console.error("Failed to fetch announcements from OryxGate:", error);
    return jsonResponse({
      configured: false,
      posts: [],
      error: "Failed to reach OryxGate.",
    }, 502);
  }
}

export async function onRequestGet(context) {
  return fetchAnnouncementsFeed(context, "announcements");
}