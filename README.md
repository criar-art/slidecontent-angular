# slidecontent-angular

Content slider components for Angular: navigation buttons, bullets, swipe (mouse, pen or touch) and automatic animation.

<a href="https://slidecontent-angularjs.web.app" target="_blank">Live Preview</a>

## Installation

```bash
npm install slidecontent-angular
```

## Compatibility

| slidecontent-angular | Angular |
| --- | --- |
| 3.1.x | 21.2+ / 22.x (no other dependency) |
| 3.0.x | 21.2+ / 22.x (needs hammerjs and Font Awesome) |
| 2.x | 21.x |
| 1.x | 18.x |

Requires Node.js `^22.22.3 || ^24.15.0` (same as Angular 22) for development.

Using an older Angular version? Install the matching major version, e.g. `npm install slidecontent-angular@2`.

## Usage

`SlideContent` and `SlideItem` are standalone components:

```typescript
import { Component } from '@angular/core';
import { SlideContent, SlideItem } from 'slidecontent-angular';

@Component({
  selector: 'app-example',
  imports: [SlideContent, SlideItem],
  template: `
    <slide-content name="My slides" [nav]="true">
      <slide-item title="First" img="first.jpg" [actived]="true" />
      <slide-item title="Second" img="second.jpg" />
    </slide-content>
  `,
})
export class AppExample {}
```

In an NgModule app, import `SlideContentAngular` in the module instead.

## `slide-content` inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | | Accessible name of the slider (`aria-label`) |
| `nav` | `boolean` | `false` | Show the previous/next buttons and the bullets |
| `animation` | `{ time?, direction?, disabled? }` | `{ time: 6000, direction: 'next' }` | Automatic animation: interval in ms, `'next'` or `'prev'`, or `disabled: true` |
| `border` | `boolean` | `false` | Border and shadow around the slider |
| `squared` | `boolean` | `false` | Square corners |
| `type` | `string` | | Extra class for the root element |
| `labelPrev` | `string` | `'Previous slide'` | `aria-label` of the previous button |
| `labelNext` | `string` | `'Next slide'` | `aria-label` of the next button |
| `labelBullet` | `string` | `'Go to slide'` | `aria-label` prefix of the bullets (`Go to slide 1`) |

Output `(change)`: index of the visible slide.

Translate the labels like any other text of your app, for example `i18n-labelPrev labelPrev="Previous slide"`.

## `slide-item` inputs

| Input | Type | Description |
| --- | --- | --- |
| `title` | `string` | Title over the image, also its alt text |
| `img` | `string` | Image URL |
| `url` | `string` | Makes the slide a link |
| `target` | `string` | Link target (`_blank` adds `rel="noopener noreferrer"`) |
| `actived` | `boolean` | Starts as the visible slide |
| `titleHidden` | `boolean` | Hide the title, keeping it as alt text |

## Examples

```html
<slide-content name="Example" [nav]="true" [animation]="{ direction: 'prev', time: 10000 }" border squared>
  <slide-item
    class="favela"
    [actived]="true"
    title="Faith in God"
    img="assets/faveladascriancas.jpg"
    url="https://github.com/criar-art/slidecontent-angular"
    target="_blank"
  />
  <slide-item title="Ermelino Matarazzo" img="assets/ermelino.jpg" />
  <slide-item [titleHidden]="true" title="Modern Office" img="assets/new-york.jpg" />
</slide-content>
```

### How it works
The `slide-item` children of `slide-content` are the slides, in page order. The first one with `[actived]="true"` starts visible, otherwise the first one.
A manual change (button, bullet or swipe) restarts the animation countdown, and a swipe never opens the link of the slide. The timer only runs in the browser (SSR-safe).

## Upgrading from 3.0

- `hammerjs` and the Font Awesome font are no longer needed: the arrows are SVG.
- The buttons no longer use the `@@to_left` / `@@to_right` i18n ids (they required `@angular/localize` in every app): use `labelPrev` and `labelNext`.

## Development

```sh
npm install
npm start                     # demo app (nucleus-angular)
npm test                      # unit tests
npm run build                 # demo app (Firebase Hosting)
npm run build:module          # package in dist/slidecontent-angular
npm run publish               # publish the package to npm
```

### :performing_arts: Who can you talk to about the project?

* :ghost: @lucasferreiralimax
* :email: lucasferreiralimax@gmail.com
