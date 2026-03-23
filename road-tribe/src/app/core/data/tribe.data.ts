// ============================================================
// Tribe Feed Mock Data
// ============================================================
// Edit posts here to change the Tribe social feed.
// imageUrl and authorAvatar reference files in src/assets/images/.
// Use 'undefined' if a post has no image.
// ============================================================

import { FeedPost } from '../models/feed.model';

export const FEED_POSTS: FeedPost[] = [
  {
    id: 'p1',
    authorName: 'Jake Morrison',
    authorUsername: '@jakerides',
    authorAvatar: 'assets/images/avatars/jake.jpg',
    timeAgo: '2 hours ago',
    content:
      'Just completed an epic 300-mile ride through the Pacific Coast Highway! The sunset views were absolutely incredible. This is what freedom feels like. 🏍️🌅',
    rideStats: {
      distance: 302,
      duration: '6h 47m',
      routeName: 'Pacific Coast Highway',
    },
    imageUrl: 'assets/images/posts/pch-ride.jpg',
    likes: 42,
    comments: 8,
  },
  {
    id: 'p2',
    authorName: 'Maria Santos',
    authorUsername: '@motoMaria',
    authorAvatar: 'assets/images/avatars/maria.jpg',
    timeAgo: '5 hours ago',
    content:
      'Finally conquered the Alpine Pass! The switchbacks were intense but the view from the top made every mile worth it. Who else has done this route?',
    rideStats: {
      distance: 66,
      duration: '2h 0m',
      routeName: 'Alpine Pass',
    },
    imageUrl: 'assets/images/posts/alpine.jpg',
    likes: 27,
    comments: 14,
  },
  {
    id: 'p3',
    authorName: 'Derek Holt',
    authorUsername: '@derekholt',
    authorAvatar: 'assets/images/avatars/derek.jpg',
    timeAgo: '1 day ago',
    content:
      'Morning ride before work — nothing like it. Even a quick 20-mile city loop sets the tone for the day.',
    rideStats: undefined,
    imageUrl: undefined,
    likes: 18,
    comments: 4,
  },
];
