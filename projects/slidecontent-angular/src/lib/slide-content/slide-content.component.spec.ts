import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SlideContent, SlideContentAnimation } from "./slide-content.component";
import { SlideItem } from "../slide-item/slide-item.component";

@Component({
  imports: [SlideContent, SlideItem],
  template: `
    <slide-content
      name="Test"
      [nav]="nav"
      [border]="true"
      [squared]="true"
      type="infinite"
      [animation]="animation"
      labelPrev="Anterior"
      (change)="changes.push($event)"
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
});
