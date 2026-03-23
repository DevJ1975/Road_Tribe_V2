// ============================================================
// TribeService
// ============================================================
// Provides the social feed posts for the Tribe screen.
// ============================================================

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FeedPost } from '../models/feed.model';
import { FEED_POSTS } from '../data/tribe.data';

@Injectable({ providedIn: 'root' })
export class TribeService {
  getPosts(): Observable<FeedPost[]> {
    return of(FEED_POSTS);
  }
}
