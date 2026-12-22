import { Component, ChangeDetectionStrategy } from '@angular/core';

import pkg from '../../package.json';
import { ExampleComponent } from './app.example';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AppComponent {
  public readonly examples = {
    navigation: `<slide-content name="Example 1" [nav]="true" [animation]="{ disabled: true }">
  <slide-item title="Ermelino Matarazzo" img="assets/ermelino.jpg" />
  <slide-item title="Faith in God" img="assets/faveladascriancas.jpg" [actived]="true" />
  <slide-item title="Modern Office" img="assets/new-york.jpg" [titleHidden]="true" />
  <slide-item title="Moto Life" img="assets/motorcycle.jpg" [titleHidden]="true" />
</slide-content>`,
    noNavigation: `<slide-content name="Example 2">
  <slide-item title="Ermelino Matarazzo" img="assets/ermelino.jpg" />
  <slide-item title="Faith in God" img="assets/faveladascriancas.jpg" />
</slide-content>`,
    animation: `<slide-content
  name="Example 3"
  [nav]="true"
  [animation]="{ direction: 'prev', time: 10000 }"
>
  ...
</slide-content>`,
    border: `<slide-content name="Example 4" [nav]="true" border>
  ...
</slide-content>`,
    squared: `<slide-content name="Example 5" [nav]="true" border squared>
  ...
</slide-content>`,
    options: `<slide-content name="Example 6" [loop]="false" bullets [height]="400" [animation]="{ disabled: true }">
  ...
</slide-content>`,
    variants: `<slide-content variant="dark" [nav]="true">...</slide-content>
<slide-content variant="minimal" [nav]="true">...</slide-content>
<slide-content variant="rounded" [nav]="true">...</slide-content>
<slide-content variant="glass" [nav]="true">...</slide-content>`,
    css: `.my-slides {
  --slidecontent-height: 250px;
  --slidecontent-radius: 24px;
  --slidecontent-transition: 1s;
  --slidecontent-button-color: #dd0031;
  --slidecontent-bullet-active-color: #dd0031;
}`,
    link: `<slide-item
  title="slidecontent-angular on npm"
  img="assets/new-york.jpg"
  url="https://www.npmjs.com/package/slidecontent-angular"
  target="_blank"
/>`,
    labels: `<slide-content
  name="Exemplo 7"
  [nav]="true"
  labelPrev="Slide anterior"
  labelNext="Próximo slide"
  labelBullet="Ir para o slide"
>
  ...
</slide-content>`,
  };
  public readonly variants = ['dark', 'minimal', 'rounded', 'glass'] as const;
  public appVersion = pkg.version;
  public angularVersion = pkg.dependencies['@angular/core'].replace('^', '');
  public configNucleus = {
    name: 'slidecontent-angular',
    github: 'https://github.com/criar-art/slidecontent-angular',
    npm: 'https://www.npmjs.com/package/slidecontent-angular',
    appVersion: this.appVersion,
    angularVersion: this.angularVersion,
    stepsInstall: [
      {
        name: 'Install',
        language: 'bash',
        content: 'npm install slidecontent-angular',
      },
      {
        name: 'Usage',
        language: 'typescript',
        content: ExampleComponent,
      },
    ],
  };
}
