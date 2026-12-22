export const ExampleComponent = `// Example Component
import { Component } from '@angular/core';
import { SlideContent, SlideItem } from 'slidecontent-angular';

@Component({
  selector: 'app-example',
  imports: [SlideContent, SlideItem],
  template: \`
    <slide-content name="My slides" [nav]="true">
      <slide-item title="First" img="first.jpg" [actived]="true" />
      <slide-item title="Second" img="second.jpg" />
    </slide-content>
  \`,
})
export class AppExample {}`;
