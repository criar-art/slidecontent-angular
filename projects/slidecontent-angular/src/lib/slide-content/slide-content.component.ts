import {
  AfterContentInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ContentChildren,
  DestroyRef,
  inject,
  Input,
  OnChanges,
  output,
  PLATFORM_ID,
  QueryList,
  signal,
} from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { SlideItem } from "../slide-item/slide-item.component";

export interface SlideContentAnimation {
  /** Interval between slides in ms (default 6000). */
  time?: number;
  /** Direction of the automatic animation (default "next"). */
  direction?: "next" | "prev";
  /** Turn off the automatic animation. */
  disabled?: boolean;
}

const DEFAULT_TIME = 6000;
const SWIPE_DISTANCE = 50;

@Component({
  selector: "slide-content",
  templateUrl: "./slide-content.component.html",
  styleUrls: ["./slide-content.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SlideContent implements AfterContentInit, OnChanges {
  /** Accessible name of the slider (aria-label). */
  @Input() name?: string;
  /** Extra class for the root element. */
  @Input() type?: string;
  /** Show the previous/next buttons and the bullets. */
  @Input({ transform: booleanAttribute }) nav = false;
  @Input({ transform: booleanAttribute }) border = false;
  @Input({ transform: booleanAttribute }) squared = false;
  @Input() animation?: SlideContentAnimation | null;
  @Input() labelPrev = "Previous slide";
  @Input() labelNext = "Next slide";
  @Input() labelBullet = "Go to slide";

  /** Index of the visible slide, after each change. */
  readonly change = output<number>();

  @ContentChildren(SlideItem) private items!: QueryList<SlideItem>;

  readonly slides = signal<SlideItem[]>([]);
  readonly activeIndex = signal(0);

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private timer: ReturnType<typeof setInterval> | null = null;
  private started = false;
  private startX: number | null = null;
  private dragged = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopTimer());
  }

  ngAfterContentInit() {
    this.sync(true);
    this.items.changes.subscribe(() => this.sync(false));
    this.started = true;
    this.startTimer();
  }

  ngOnChanges() {
    if (this.started) this.startTimer();
  }

  prev() {
    this.go(this.activeIndex() - 1);
  }

  next() {
    this.go(this.activeIndex() + 1);
  }

  go(index: number) {
    const slides = this.slides();
    if (!slides.length) return;
    const next = ((index % slides.length) + slides.length) % slides.length;
    this.activate(next);
    this.change.emit(next);
  }

  /** A manual change restarts the countdown, so the slide does not jump right away. */
  userGo(index: number) {
    this.go(index);
    this.startTimer();
  }

  onPointerDown(event: PointerEvent) {
    if (event.button !== 0) return;
    this.startX = event.clientX;
    this.dragged = false;
  }

  onPointerMove(event: PointerEvent) {
    if (this.startX === null) return;
    const delta = event.clientX - this.startX;
    if (Math.abs(delta) >= SWIPE_DISTANCE) {
      this.userGo(this.activeIndex() + (delta < 0 ? 1 : -1));
      // One slide per gesture: wait for the next pointerdown
      this.startX = null;
      this.dragged = true;
    }
  }

  onPointerUp() {
    this.startX = null;
  }

  /** A swipe must not also open the link of the slide under the pointer. */
  onClickCapture(event: Event) {
    if (this.dragged) {
      event.preventDefault();
      event.stopPropagation();
      this.dragged = false;
    }
  }

  private sync(initial: boolean) {
    const previous = this.slides()[this.activeIndex()];
    const slides = this.items.toArray();
    this.slides.set(slides);
    let index = initial ? slides.findIndex((slide) => slide.actived) : slides.indexOf(previous);
    if (index < 0) index = 0;
    this.activate(index);
  }

  private activate(index: number) {
    this.activeIndex.set(index);
    this.slides().forEach((slide, i) => slide.isActive.set(i === index));
  }

  private get time() {
    return this.animation?.disabled ? 0 : this.animation?.time ?? DEFAULT_TIME;
  }

  private startTimer() {
    this.stopTimer();
    if (!this.isBrowser || this.time <= 0) return;
    this.timer = setInterval(
      () => (this.animation?.direction === "prev" ? this.prev() : this.next()),
      this.time,
    );
  }

  private stopTimer() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
}
