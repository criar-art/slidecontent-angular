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
| `nav` | `boolean` | `false` | Show the previous/next buttons (and the bullets) |
| `bullets` | `boolean` | same as `nav` | Show the bullets |
| `animation` | `{ time?, direction?, disabled? }` | `{ time: 6000, direction: 'next' }` | Automatic animation: interval in ms, `'next'` or `'prev'`, or `disabled: true` |
| `loop` | `boolean` | `true` | Go from the last slide back to the first; without it the arrows stop at the ends and the animation stops at the last slide |
| `pauseOnHover` | `boolean` | `true` | Pause the animation while the mouse is over the slider |
| `swipe` | `boolean` | `true` | Change slides by dragging with mouse, pen or touch |
| `keyboard` | `boolean` | `true` | Change slides with the ← → keys when the focus is in the slider |
| `height` | `number \| string` | `300px` | Height of the slider (number in px or any CSS length) |
| `variant` | `'default' \| 'dark' \| 'minimal' \| 'rounded' \| 'glass'` | `'default'` | Ready-made style |
| `border` | `boolean` | `false` | Border and shadow around the slider |
| `squared` | `boolean` | `false` | Square corners |
| `type` | `string` | | Extra class for the root element |
| `labelPrev` | `string` | `'Previous slide'` | `aria-label` of the previous button |
| `labelNext` | `string` | `'Next slide'` | `aria-label` of the next button |
| `labelBullet` | `string` | `'Go to slide'` | `aria-label` prefix of the bullets (`Go to slide 1`) |
| `fullscreen` | `boolean` | `false` | Show a button that puts the slider in fullscreen (hidden when the browser has no Fullscreen API, e.g. iPhone) |
| `labelFullscreen` | `string` | `'Enter fullscreen'` | `aria-label` of the fullscreen button |
| `labelExitFullscreen` | `string` | `'Exit fullscreen'` | `aria-label` of the fullscreen button in fullscreen |

Outputs:
- `(change)`: index of the visible slide.
- `(fullscreenChange)`: `true` when the slider enters fullscreen, `false` when it leaves.

Through `@ViewChild(SlideContent)`: `prev()`, `next()`, `go(index)`, `toggleFullscreen()`, and the `activeIndex()` / `isFullscreen()` signals.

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

`title` is not shown as the native tooltip of the element.

## Styles

Ready-made styles with the `variant` input:

| Variant | Look |
| --- | --- |
| `default` | White round buttons and bar bullets |
| `dark` | Dark background, dark buttons, white active bullet |
| `minimal` | No button background, thin line bullets, square corners |
| `rounded` | Large corners, dot bullets with a long active dot |
| `glass` | Frosted translucent buttons and dot bullets |

```html
<slide-content variant="glass" [nav]="true">...</slide-content>
```

CSS variables, set on the slider or any parent (they also customize a variant):

| Variable | Default |
| --- | --- |
| `--slidecontent-height` | `300px` |
| `--slidecontent-max-width` | `1000px` |
| `--slidecontent-radius` | `10px` |
| `--slidecontent-background` | `#fff` |
| `--slidecontent-transition` | `0.3s` |
| `--slidecontent-button-color` | `#444` |
| `--slidecontent-button-background` | `#fff` |
| `--slidecontent-button-border` | `#444` |
| `--slidecontent-bullet-color` | `#fff` |
| `--slidecontent-bullet-active-color` | `rgba(68, 68, 68, 0.5)` |
| `--slidecontent-bullet-width` | `30px` |
| `--slidecontent-bullet-height` | `10px` |
| `--slidecontent-title-color` | inherited |
| `--slidecontent-title-background` | `rgba(255, 255, 255, 0.2)` |
| `--slidecontent-fullscreen-background` | `#000` |
| `--slidecontent-fullscreen-fit` | `contain` (`object-fit` of the images in fullscreen) |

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

### Fullscreen

```html
<slide-content [nav]="true" fullscreen (fullscreenChange)="onFullscreen($event)">...</slide-content>
```

In fullscreen the slider takes the whole screen and shows the photos whole on a dark background; Esc leaves and the arrow keys change slides.

### Customize a variant

```html
<slide-content class="my-glass" variant="glass" [nav]="true">...</slide-content>
```

```css
.my-glass {
  --slidecontent-bullet-active-color: #dd0031;
}
```

### How it works
The `slide-item` children of `slide-content` are the slides, in page order. The first one with `[actived]="true"` starts visible, otherwise the first one.
A manual change (button, bullet, swipe or arrow key) restarts the animation countdown, and a swipe never opens the link of the slide. The timer only runs in the browser (SSR-safe).

Accessibility: the animation pauses while the mouse is over the slider or the keyboard focus is inside it, and does not run when the system asks for reduced motion (`prefers-reduced-motion`). Changes made by the user are announced by screen readers, the automatic ones are not.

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
