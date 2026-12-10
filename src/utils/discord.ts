export interface DiscordBlogPost {
  id: string;
  title: string;
  body: string;
  author: {
    name: string;
    avatar: string;
    role?: string;
  };
  timestamp: string;
  editedTimestamp: string | null;
  images: string[];
  embeds: {
    title?: string;
    description?: string;
    url?: string;
    color?: string;
    image?: string;
    thumbnail?: string;
    fields?: { name: string; value: string; inline?: boolean }[];
  }[];
  reactions: {
    emoji: string;
    count: number;
  }[];
  discordUrl: string;
  pinned: boolean;
}

/**
 * Static fallback data is used until the browser receives a live
 * response from the Cloudflare Function backed by OryxGate.
 * No Discord credentials or API requests belong in this utility.
 */
export async function fetchDiscordAnnouncements(limit = 25) {
  return {
    posts: SAMPLE_ANNOUNCEMENTS.slice(0, limit),
    configured: false,
  };
}

export async function fetchDiscordRouteNews(limit = 25) {
  return {
    posts: SAMPLE_ROUTE_NEWS.slice(0, limit),
    configured: false,
  };
}
export const SAMPLE_ROUTE_NEWS: DiscordBlogPost[] = [
  {
    id: "route-sample-1",
    title: "New Seasonal & Codeshare Routes Added to the Database",
    body: "Our Operations Team has updated the **Qatari Virtual Route Database** with new seasonal frequencies out of **Hamad International Airport (OTHH)** alongside expanded codeshare connections across Europe, Asia, and the Americas.\n\nExplore all updated flight numbers, aircraft assignments, and flight times on the **Route Database** and **Route Map** pages!",
    author: {
      name: "Qatari Virtual Operations Team",
      avatar: "/images/Logo2.png",
      role: "Route Operations",
    },
    timestamp: "2026-10-30T16:00:00.000Z",
    editedTimestamp: null,
    images: [],
    embeds: [],
    reactions: [
      { emoji: "🛫", count: 31 },
      { emoji: "🌍", count: 24 },
    ],
    discordUrl: "https://discord.com/app",
    pinned: true,
  },
];

export const SAMPLE_ANNOUNCEMENTS: DiscordBlogPost[] = [
  {
    id: "sample-1",
    title: "Infinite Flight LIVE Operations & Fleet Expansion",
    body: "As Qatari Virtual continues to grow in the **Infinite Flight LIVE** environment, we are thrilled to welcome our newest batch of pilots to the Doha hub!\n\nMake sure to check out the updated **Route Map** and **Tours** pages for our latest continental legs, and join our weekly group flights posted in the events channel.",
    author: {
      name: "Qatari Virtual Executive Team",
      avatar: "/images/Logo2.png",
      role: "Official Announcement",
    },
    timestamp: "2026-10-28T18:00:00.000Z",
    editedTimestamp: null,
    images: ["/images/About-Hero.png"],
    embeds: [],
    reactions: [
      { emoji: "🇶🇦", count: 42 },
      { emoji: "✈️", count: 35 },
      { emoji: "🔥", count: 29 },
    ],
    discordUrl: "https://discord.com/app",
    pinned: true,
  },
];
