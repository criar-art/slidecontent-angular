import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { SlideContentAngular } from '../../projects/slidecontent-angular/src/public-api';
import { NucleusAngularApp, NucleusBox, NucleusCode } from 'nucleus-angular';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, SlideContentAngular, NucleusAngularApp, NucleusBox, NucleusCode],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
