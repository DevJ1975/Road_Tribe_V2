// ============================================================
// Tribe Feed Models
// Describes social posts shown on the Tribe screen.
// ============================================================

/** Compact ride stats embedded in a Tribe post */
export interface PostRideStats {
  distance: number;   // miles
  duration: string;   // e.g. "6h 47m"
  routeName: string;
}

/** A single post in the Tribe social feed */
export interface FeedPost {
  id: string;
  authorName: string;
  authorUsername: string;  // e.g. "@jakerides"
  authorAvatar: string;    // path to avatar image
  timeAgo: string;         // human-readable e.g. "2 hours ago"
  content: string;
  rideStats?: PostRideStats;  // optional — not every post has ride stats
  imageUrl?: string;           // optional post photo
  likes: number;
  comments: number;
}
