import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  Input,
  signal,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";

let nextId = 0;

@Component({
  selector: "slide-item",
  templateUrl: "./slide-item.component.html",
  styleUrls: ["./slide-item.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  // The title input must not also become the native tooltip of the element
  host: { "[attr.title]": "null" },
})
export class SlideItem {
  /** Starts as the visible slide. */
  @Input({ transform: booleanAttribute }) actived = false;
  @Input() title = "";
  @Input() img = "";
  @Input() url?: string;
  @Input() target?: string;
  /** Use the title only as the image alt text. */
  @Input({ transform: booleanAttribute }) titleHidden = false;

  /** Set by the parent slide-content. */
  readonly isActive = signal(false);
  readonly slideId = `slide-item-${nextId++}`;
}
