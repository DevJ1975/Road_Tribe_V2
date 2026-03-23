// ============================================================
// TribePage — the social feed screen.
// ============================================================

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonTextarea,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { imageOutline, sendOutline } from 'ionicons/icons';

import { TribeService } from '../../core/services/tribe.service';
import { FeedPost } from '../../core/models/feed.model';
import { FeedPostCardComponent } from '../../shared/components/feed-post-card/feed-post-card.component';

@Component({
  selector: 'app-tribe',
  templateUrl: './tribe.page.html',
  styleUrls: ['./tribe.page.scss'],
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonTextarea,
    FeedPostCardComponent,
  ],
})
export class TribePage implements OnInit {
  posts: FeedPost[] = [];
  newPostText = '';

  constructor(private tribeService: TribeService) {
    addIcons({ imageOutline, sendOutline });
  }

  ngOnInit() {
    this.tribeService.getPosts().subscribe(p => (this.posts = p));
  }

  /** Stub: posting functionality will be wired to a backend later */
  onPost() {
    if (!this.newPostText.trim()) return;
    // TODO: connect to backend — for now just clear the field
    this.newPostText = '';
  }
}
