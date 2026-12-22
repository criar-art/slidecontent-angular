import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { SlideContent } from "./slide-content/slide-content.component";
import { SlideItem } from "./slide-item/slide-item.component";

@NgModule({
  declarations: [SlideContent, SlideItem],
  exports: [SlideContent, SlideItem],
  imports: [CommonModule],
})
export class SlideContentAngular {}
