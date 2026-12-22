import { ChangeDetectionStrategy, Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SlideContent, SlideContentAnimation, SlideContentVariant } from "./slide-content.component";
import { SlideItem } from "../slide-item/slide-item.component";

@Component({
  imports: [SlideContent, SlideItem],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <slide-content
      name="Test"
      [nav]="nav"
      [border]="true"
      [squared]="true"
      type="infinite"
      [animation]="animation"
      [loop]="loop"
      [bullets]="bullets"
      [keyboard]="keyboard"
      [swipe]="swipe"
      [height]="height"
      [variant]="variant"
      [fullscreen]="fullscreen"
      labelPrev="Anterior"
      (change)="changes.push($event)"
      (fullscreenChange)="fullscreenChanges.push($event)"
    >
      <slide-item title="A" img="a.jpg" />
      <slide-item title="B" img="b.jpg" [actived]="activeB" />
      <slide-item title="C" img="c.jpg" />
    </slide-content>
  `,
})
class HostComponent {
  nav = true;
  activeB = false;
  animation: SlideContentAnimation | null = { disabled: true };
  loop = true;
  bullets?: boolean;
  keyboard = true;
  swipe = true;
  height?: number | string;
  variant: SlideContentVariant = "default";
  fullscreen = false;
  fullscreenChanges: boolean[] = [];
  changes: number[] = [];
}

describe("SlideContent", () => {
  let fixture: ComponentFixture<HostComponent>;
  let element: HTMLElement;

  const activeTitle = () => element.querySelector(".slide-item.actived h1")?.textContent;
  const click = (selector: string) => {
    (element.querySelector(selector) as HTMLElement).click();
    fixture.detectChanges();
  };

  function create(setup: (host: HostComponent) => void = () => {}) {
    fixture = TestBed.createComponent(HostComponent);
    setup(fixture.componentInstance);
    fixture.detectChanges();
    element = fixture.nativeElement;
  }

  it("starts on the first slide", () => {
    create();
    expect(element.querySelectorAll(".slide-item.actived").length).toBe(1);
    expect(activeTitle()).toBe("A");
  });

  it("starts on the actived slide", () => {
    create((host) => (host.activeB = true));
    expect(activeTitle()).toBe("B");
  });

  it("navigates with the buttons, wraps around and emits change", () => {
    create();
    click(".btn.prev");
    expect(activeTitle()).toBe("C");
    click(".btn.next");
    expect(activeTitle()).toBe("A");
    expect(fixture.componentInstance.changes).toEqual([2, 0]);
  });

  it("goes to a slide by its bullet", () => {
    create();
    const bullets = element.querySelectorAll(".bullet");
    expect(bullets.length).toBe(3);
    click(".bullet:nth-child(3)");
    expect(activeTitle()).toBe("C");
    expect(element.querySelectorAll(".bullet")[2].getAttribute("aria-current")).toBe("true");
  });

  it("applies the classes and labels", () => {
    create();
    const section = element.querySelector(".slide-content")!;
    expect(section.classList).toContain("border");
    expect(section.classList).toContain("squared");
    expect(section.classList).toContain("infinite");
    expect(section.classList).not.toContain("type");
    expect(section.getAttribute("aria-label")).toBe("Test");
    expect(element.querySelector(".btn.prev")!.getAttribute("aria-label")).toBe("Anterior");
  });

  it("hides the navigation without nav", () => {
    create((host) => (host.nav = false));
    expect(element.querySelector(".btn")).toBeNull();
  });

  it("animates and follows the direction", () => {
    jasmine.clock().install();
    try {
      create((host) => (host.animation = { direction: "prev", time: 1000 }));
      jasmine.clock().tick(1000);
      fixture.detectChanges();
      expect(activeTitle()).toBe("C");
    } finally {
      fixture.destroy();
      jasmine.clock().uninstall();
    }
  });

  it("changes one slide per swipe", () => {
    create();
    const section = element.querySelector(".slide-content")!;
    section.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 300 }));
    section.dispatchEvent(new PointerEvent("pointermove", { clientX: 200 }));
    section.dispatchEvent(new PointerEvent("pointermove", { clientX: 0 }));
    section.dispatchEvent(new PointerEvent("pointerup"));
    fixture.detectChanges();
    expect(activeTitle()).toBe("B");
  });

  it("stops at the ends without loop", () => {
    create((host) => (host.loop = false));
    expect((element.querySelector(".btn.prev") as HTMLButtonElement).disabled).toBeTrue();
    click(".btn.next");
    click(".btn.next");
    expect(activeTitle()).toBe("C");
    expect((element.querySelector(".btn.next") as HTMLButtonElement).disabled).toBeTrue();
  });

  it("stops the animation at the end without loop", () => {
    jasmine.clock().install();
    try {
      create((host) => {
        host.loop = false;
        host.animation = { time: 1000 };
      });
      jasmine.clock().tick(10000);
      fixture.detectChanges();
      expect(activeTitle()).toBe("C");
    } finally {
      fixture.destroy();
      jasmine.clock().uninstall();
    }
  });

  it("shows the bullets apart from the arrows", () => {
    create((host) => {
      host.nav = false;
      host.bullets = true;
    });
    expect(element.querySelector(".btn")).toBeNull();
    expect(element.querySelectorAll(".bullet").length).toBe(3);
  });

  it("does not emit change for the current slide", () => {
    create();
    click(".bullet:nth-child(1)");
    expect(fixture.componentInstance.changes).toEqual([]);
  });

  it("sets the height and the variant", () => {
    create((host) => {
      host.height = 400;
      host.variant = "glass";
    });
    const section = element.querySelector(".slide-content") as HTMLElement;
    expect(section.style.getPropertyValue("--slidecontent-height")).toBe("400px");
    expect(section.classList).toContain("variant-glass");
    expect(section.classList).toContain("infinite");
  });

  it("changes slide with the arrow keys, unless keyboard is off", () => {
    create();
    const section = element.querySelector(".slide-content")!;
    section.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
    fixture.detectChanges();
    expect(activeTitle()).toBe("B");
    fixture.componentInstance.keyboard = false;
    fixture.detectChanges();
    section.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
    fixture.detectChanges();
    expect(activeTitle()).toBe("B");
  });

  it("ignores swipes when swipe is off", () => {
    create((host) => (host.swipe = false));
    const section = element.querySelector(".slide-content")!;
    section.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 300 }));
    section.dispatchEvent(new PointerEvent("pointermove", { clientX: 100 }));
    fixture.detectChanges();
    expect(activeTitle()).toBe("A");
  });

  it("pauses the animation while hovered or focused", () => {
    jasmine.clock().install();
    try {
      create((host) => (host.animation = { time: 1000 }));
      const section = element.querySelector(".slide-content")!;
      section.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
      jasmine.clock().tick(3000);
      fixture.detectChanges();
      expect(activeTitle()).toBe("A");
      expect(element.querySelector(".slide-contents")!.getAttribute("aria-live")).toBe("polite");
      section.dispatchEvent(new PointerEvent("pointerleave"));
      jasmine.clock().tick(1000);
      fixture.detectChanges();
      expect(activeTitle()).toBe("B");
      expect(element.querySelector(".slide-contents")!.getAttribute("aria-live")).toBe("off");
      // keyboard focus (focus-visible) pauses
      const next = element.querySelector(".btn.next") as HTMLButtonElement;
      spyOn(next, "matches").and.returnValue(true);
      next.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
      jasmine.clock().tick(3000);
      fixture.detectChanges();
      expect(activeTitle()).toBe("B");
    } finally {
      fixture.destroy();
      jasmine.clock().uninstall();
    }
  });

  it("keeps animating after a mouse click on a button", () => {
    jasmine.clock().install();
    try {
      create((host) => (host.animation = { time: 1000 }));
      const next = element.querySelector(".btn.next") as HTMLButtonElement;
      spyOn(next, "matches").and.returnValue(false);
      next.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
      jasmine.clock().tick(1000);
      fixture.detectChanges();
      expect(activeTitle()).toBe("B");
    } finally {
      fixture.destroy();
      jasmine.clock().uninstall();
    }
  });

  describe("fullscreen", () => {
    let current: Element | null = null;
    const fire = () => document.dispatchEvent(new Event("fullscreenchange"));

    beforeEach(() => {
      current = null;
      spyOnProperty(document, "fullscreenEnabled", "get").and.returnValue(true);
      spyOnProperty(document, "fullscreenElement", "get").and.callFake(() => current);
      spyOn(HTMLElement.prototype, "requestFullscreen").and.callFake(function (this: HTMLElement) {
        current = this;
        fire();
        return Promise.resolve();
      });
      spyOn(document, "exitFullscreen").and.callFake(() => {
        current = null;
        fire();
        return Promise.resolve();
      });
    });

    it("shows the button only with the fullscreen input", () => {
      create();
      expect(element.querySelector(".fullscreen-btn")).toBeNull();
      fixture.componentInstance.fullscreen = true;
      fixture.detectChanges();
      expect(element.querySelector(".fullscreen-btn")).not.toBeNull();
    });

    it("enters and leaves fullscreen and emits fullscreenChange", async () => {
      create((host) => (host.fullscreen = true));
      click(".fullscreen-btn");
      await fixture.whenStable();
      fixture.detectChanges();
      expect(element.querySelector(".slide-content")!.classList).toContain("is-fullscreen");
      expect(element.querySelector(".fullscreen-btn")!.getAttribute("aria-label")).toBe("Exit fullscreen");
      click(".fullscreen-btn");
      await fixture.whenStable();
      fixture.detectChanges();
      expect(element.querySelector(".slide-content")!.classList).not.toContain("is-fullscreen");
      expect(fixture.componentInstance.fullscreenChanges).toEqual([true, false]);
    });
  });
});
