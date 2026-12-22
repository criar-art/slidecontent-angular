import { NgModule } from "@angular/core";

import { SlideContent } from "./slide-content/slide-content.component";
import { SlideItem } from "./slide-item/slide-item.component";

/** Kept for NgModule apps: standalone components can also be imported directly. */
@NgModule({
  imports: [SlideContent, SlideItem],
  exports: [SlideContent, SlideItem],
})
export class SlideContentAngular {}
