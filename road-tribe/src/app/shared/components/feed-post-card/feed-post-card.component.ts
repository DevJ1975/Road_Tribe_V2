// ============================================================
// FeedPostCard Component
// ============================================================
// Renders a single post in the Tribe social feed.
// Receives a FeedPost via @Input().
//
// The rideStats and imageUrl fields are optional — the template
// uses *ngIf to show them only when they exist.
// ============================================================

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { locationOutline, timeOutline, heartOutline, chatbubbleOutline, navigateOutline } from 'ionicons/icons';
import { FeedPost } from '../../../core/models/feed.model';

@Component({
  selector: 'app-feed-post-card',
  templateUrl: './feed-post-card.component.html',
  styleUrls: ['./feed-post-card.component.scss'],
  imports: [CommonModule, IonIcon],
})
export class FeedPostCardComponent {
  @Input() post!: FeedPost;

  constructor() {
    addIcons({ locationOutline, timeOutline, heartOutline, chatbubbleOutline, navigateOutline });
  }

  /** Returns first letter of author's first name for the avatar fallback */
  get avatarInitial(): string {
    return this.post?.authorName?.charAt(0) ?? '?';
  }
}
