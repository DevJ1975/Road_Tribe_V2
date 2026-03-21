import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,IonButton,IonIcon, IonCard, IonCardContent, IonSpinner } from '@ionic/angular/standalone';
import {addIcons} from 'ionicons/';
import {mapOutline, navigateOutline, speedometerOutline} from 'ionicons/icons';
import { GeolocationService, LocationData } from '../services/geolocation.service';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  imports: [IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonButton,IonIcon, IonCard, IonCardContent, IonSpinner, CommonModule],
})
export class FolderPage implements OnInit, OnDestroy {
  public folder!: string;
  public location: LocationData | null = null;
  public loading = false;
  private activatedRoute = inject(ActivatedRoute);
  private geolocationService = inject(GeolocationService);
  private destroy$ = new Subject<void>();

  constructor() {
    addIcons({mapOutline, navigateOutline, speedometerOutline});
  }

  ngOnInit() {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;

    if (this.folder === 'map') {
      this.initializeGPS();
    }
  }

  initializeGPS() {
    this.loading = true;
    this.geolocationService.location$
      .pipe(takeUntil(this.destroy$))
      .subscribe((location) => {
        this.location = location;
        this.loading = false;
      });

    this.geolocationService.startWatching();
  }

  ngOnDestroy() {
    this.geolocationService.stopWatching();
    this.destroy$.next();
    this.destroy$.complete();
  }
}
