import { Component, inject, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent,IonButton,IonIcon, IonCard, IonCardContent, IonSpinner } from '@ionic/angular/standalone';
import {addIcons} from 'ionicons/';
import {mapOutline, navigateOutline, speedometerOutline} from 'ionicons/icons';
import { GeolocationService, LocationData } from '../services/geolocation.service';
import { CommonModule } from '@angular/common';
import { Subject, Subscription } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import * as L from 'leaflet';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  imports: [IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonButton,IonIcon, IonCard, IonCardContent, IonSpinner, CommonModule],
})
export class FolderPage implements OnInit, OnDestroy, AfterViewInit {
  public folder!: string;
  public location: LocationData | null = null;
  public loading = false;
  private activatedRoute = inject(ActivatedRoute);
  private geolocationService = inject(GeolocationService);
  private destroy$ = new Subject<void>();
  private positionSub: Subscription | null = null;
  private map: L.Map | null = null;
  private marker: L.Marker | null = null;

  constructor() {
    addIcons({mapOutline, navigateOutline, speedometerOutline});
  }

  ngOnInit() {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;

    if (this.folder === 'map') {
      this.initializeGPS();
    }
  }

  ngAfterViewInit() {
    // Map will be initialized when location is received. No-op here.
  }

  initializeGPS() {
    this.loading = true;

    if (this.positionSub) {
      this.positionSub.unsubscribe();
      this.geolocationService.stopWatching();
    }

    this.positionSub = this.geolocationService.location$
      .pipe(takeUntil(this.destroy$))
      .subscribe((location) => {
        this.location = location;
        this.loading = false;

        if (location) {
          if (!this.map) {
            this.initializeMap(location);
          } else {
            this.updateMap(location);
          }
        }
      });

    this.geolocationService.startWatching();
  }

  ngOnDestroy() {
    if (this.positionSub) {
      this.positionSub.unsubscribe();
    }
    this.geolocationService.stopWatching();
    this.destroy$.next();
    this.destroy$.complete();

    if (this.map) {
      this.map.remove();
    }
  }

  private initializeMap(location: LocationData) {
    this.map = L.map('map').setView([location.latitude, location.longitude], 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    this.marker = L.marker([location.latitude, location.longitude]).addTo(this.map)
      .bindPopup('You are here!')
      .openPopup();
  }

  private updateMap(location: LocationData) {
    if (this.map && this.marker) {
      this.marker.setLatLng([location.latitude, location.longitude]);
      this.map.setView([location.latitude, location.longitude]);
    }
  }
}
