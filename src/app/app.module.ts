import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatSnackBarModule } from "@angular/material/snack-bar";


import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PassengerDashboardComponent } from './shared/component/passenger-dashboard/passenger-dashboard.component';
import { PassengerCountComponent } from './shared/component/passenger-count/passenger-count.component';
import { PassengerCardComponent } from './shared/component/passenger-card/passenger-card.component';

@NgModule({
  declarations: [
    AppComponent,
    PassengerDashboardComponent,
    PassengerCountComponent,
    PassengerCardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatSnackBarModule,
    MatCardModule,
    MatButtonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
