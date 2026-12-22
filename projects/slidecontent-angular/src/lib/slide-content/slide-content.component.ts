import {
  AfterContentInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  ContentChildren,
  DestroyRef,
  ElementRef,
  inject,
  Input,
  OnChanges,
  output,
  PLATFORM_ID,
  QueryList,
  signal,
  SimpleChanges,
  ViewChild,
} from "@angular/core";
import { DOCUMENT, isPlatformBrowser } from "@angular/common";
import { SlideItem } from "../slide-item/slide-item.component";
import {
  exitFullscreen,
  FULLSCREEN_EVENTS,
  fullscreenElement,
  fullscreenSupported,
  isKeyboardFocus,
  requestFullscreen,
} from "../fullscreen";

export interface SlideContentAnimation {
  /** Interval between slides in ms (default 6000). */
  time?: number;
  /** Direction of the automatic animation (default "next"). */
  direction?: "next" | "prev";
  /** Turn off the automatic animation. */
  disabled?: boolean;
}

/** Ready-made styles; "default" keeps the original look. */
export type SlideContentVariant = "default" | "dark" | "minimal" | "rounded" | "glass";

const DEFAULT_TIME = 6000;
const SWIPE_DISTANCE = 50;

/** `undefined` keeps "not set" (bullets follows nav), anything else is a boolean. */
export function optionalBoolean(value: unknown): boolean | undefined {
  return value === undefined || value === null ? undefined : booleanAttribute(value);
}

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
  /** Show the previous/next buttons (and the bullets, unless `bullets` says otherwise). */
  @Input({ transform: booleanAttribute }) nav = false;
  /** Show the bullets; follows `nav` when not set. */
  @Input({ transform: optionalBoolean }) bullets?: boolean;
  @Input({ transform: booleanAttribute }) border = false;
  @Input({ transform: booleanAttribute }) squared = false;
  @Input() animation?: SlideContentAnimation | null;
  /** Go from the last slide back to the first (and the other way round). */
  @Input({ transform: booleanAttribute }) loop = true;
  /** Pause the animation while the mouse is over the slider. */
  @Input({ transform: booleanAttribute }) pauseOnHover = true;
  /** Change slides by dragging with mouse, pen or touch. */
  @Input({ transform: booleanAttribute }) swipe = true;
  /** Change slides with the arrow keys when the focus is in the slider. */
  @Input({ transform: booleanAttribute }) keyboard = true;
  /** Ready-made style: "dark", "minimal", "rounded" or "glass". */
  @Input() variant: SlideContentVariant = "default";
  /** Height of the slider: number in px or any CSS length (default 300px). */
  @Input() height?: number | string;
  @Input() labelPrev = "Previous slide";
  @Input() labelNext = "Next slide";
  @Input() labelBullet = "Go to slide";
  /** Show a button that puts the slider in fullscreen (when the browser supports it). */
  @Input({ transform: booleanAttribute }) fullscreen = false;
  @Input() labelFullscreen = "Enter fullscreen";
  @Input() labelExitFullscreen = "Exit fullscreen";

  /** Index of the visible slide, after each change. */
  readonly change = output<number>();
  /** True when the slider enters fullscreen, false when it leaves. */
  readonly fullscreenChange = output<boolean>();

  @ContentChildren(SlideItem) private items!: QueryList<SlideItem>;
  @ViewChild("root", { static: true }) private root!: ElementRef<HTMLElement>;

  readonly isFullscreen = signal(false);
  readonly canFullscreen = signal(false);
  private readonly document = inject(DOCUMENT);

  readonly slides = signal<SlideItem[]>([]);
  readonly activeIndex = signal(0);
  readonly autoplaying = signal(false);
  private readonly loopSignal = signal(true);
  readonly canPrev = computed(() => this.slides().length > 1 && (this.loopSignal() || this.activeIndex() > 0));
  readonly canNext = computed(
    () => this.slides().length > 1 && (this.loopSignal() || this.activeIndex() < this.slides().length - 1),
  );

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private timer: ReturnType<typeof setInterval> | null = null;
  private started = false;
  private hovered = false;
  private focused = false;
  private startX: number | null = null;
  private dragged = false;

  constructor() {
    const onFullscreenChange = () => this.onFullscreenChange();
    if (this.isBrowser) {
      this.canFullscreen.set(fullscreenSupported(this.document));
      FULLSCREEN_EVENTS.forEach((name) => this.document.addEventListener(name, onFullscreenChange));
    }
    inject(DestroyRef).onDestroy(() => {
      this.stopTimer();
      FULLSCREEN_EVENTS.forEach((name) => this.document.removeEventListener(name, onFullscreenChange));
    });
  }

  /** Enters or leaves fullscreen. */
  toggleFullscreen() {
    return this.isFullscreen() ? exitFullscreen(this.document) : requestFullscreen(this.root.nativeElement);
  }

  private onFullscreenChange() {
    const now = fullscreenElement(this.document) === this.root.nativeElement;
    if (now === this.isFullscreen()) return;
    this.isFullscreen.set(now);
    this.fullscreenChange.emit(now);
  }

  get showBullets() {
    return this.bullets ?? this.nav;
  }

  get heightValue() {
    if (this.height === undefined || this.height === null || this.height === "") return null;
    return typeof this.height === "number" ? `${this.height}px` : this.height;
  }

  ngAfterContentInit() {
    this.sync(true);
    this.items.changes.subscribe(() => this.sync(false));
    this.started = true;
    this.startTimer();
  }

  ngOnChanges(changes: SimpleChanges) {
    this.loopSignal.set(this.loop);
    if (this.started && (changes["animation"] || changes["loop"])) this.startTimer();
  }

  /** Shows the previous slide; returns false when there is nowhere to go. */
  prev() {
    return this.go(this.activeIndex() - 1);
  }

  /** Shows the next slide; returns false when there is nowhere to go. */
  next() {
    return this.go(this.activeIndex() + 1);
  }

  /** Shows the slide at `index`; returns false when there is nowhere to go. */
  go(index: number) {
    const count = this.slides().length;
    if (!count) return false;
    const next = this.loop ? ((index % count) + count) % count : Math.min(Math.max(index, 0), count - 1);
    if (next === this.activeIndex()) return false;
    this.activate(next);
    this.change.emit(next);
    return true;
  }

  /** A manual change restarts the countdown, so the slide does not jump right away. */
  userGo(index: number) {
    this.go(index);
    if (this.timer) this.startTimer();
  }

  onPointerDown(event: PointerEvent) {
    if (!this.swipe || event.button !== 0) return;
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

  onPointerEnter(event: PointerEvent) {
    if (!this.pauseOnHover || event.pointerType !== "mouse") return;
    this.hovered = true;
    this.stopTimer();
  }

  onPointerLeave() {
    this.startX = null;
    if (!this.hovered) return;
    this.hovered = false;
    this.startTimer();
  }

  onFocusIn(event: FocusEvent) {
    if (!isKeyboardFocus(event.target)) return;
    this.focused = true;
    this.stopTimer();
  }

  onFocusOut(event: FocusEvent) {
    if ((event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) return;
    this.focused = false;
    this.startTimer();
  }

  onKeydown(event: KeyboardEvent) {
    if (!this.keyboard || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    this.userGo(this.activeIndex() + (event.key === "ArrowLeft" ? -1 : 1));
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

  /** The animation pauses while hovered or focused and is off with reduced motion. */
  private startTimer() {
    this.stopTimer();
    if (!this.isBrowser || this.time <= 0 || this.hovered || this.focused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    this.timer = setInterval(() => {
      const moved = this.animation?.direction === "prev" ? this.prev() : this.next();
      // Without loop the animation stops at the end
      if (!moved) this.stopTimer();
    }, this.time);
    this.autoplaying.set(true);
  }

  private stopTimer() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.autoplaying.set(false);
  }
}
