import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SlideItem } from "./slide-item.component";

describe("SlideItem", () => {
  let fixture: ComponentFixture<SlideItem>;
  let element: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(SlideItem);
    fixture.componentRef.setInput("title", "City");
    fixture.componentRef.setInput("img", "city.jpg");
    element = fixture.nativeElement;
  });

  it("renders the title and image", () => {
    fixture.detectChanges();
    expect(element.querySelector("h1")!.textContent).toBe("City");
    expect(element.querySelector("img")!.getAttribute("alt")).toBe("City");
  });

  it("renders a link with url", () => {
    fixture.componentRef.setInput("url", "https://example.com/");
    fixture.componentRef.setInput("target", "_blank");
    fixture.detectChanges();
    const link = element.querySelector("a")!;
    expect(link.getAttribute("href")).toBe("https://example.com/");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("keeps the title as alt text with titleHidden", () => {
    fixture.componentRef.setInput("titleHidden", true);
    fixture.detectChanges();
    expect(element.querySelector("h1")).toBeNull();
    expect(element.querySelector("img")!.getAttribute("alt")).toBe("City");
  });

  it("does not show the title as a native tooltip", () => {
    fixture.detectChanges();
    expect(element.hasAttribute("title")).toBeFalse();
  });
});
