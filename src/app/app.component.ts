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
    animation: `<slide-content name="Example 3" [nav]="true" [animation]="{ direction: 'prev', time: 3000 }">
  ...
</slide-content>`,
    fullscreen: `<slide-content
  name="Example 4"
  [nav]="true"
  fullscreen
  (fullscreenChange)="fullscreenOn = $event"
>
  ...
</slide-content>`,
    border: `<slide-content name="Example 5" [nav]="true" border>
  ...
</slide-content>`,
    squared: `<slide-content name="Example 6" [nav]="true" border squared>
  ...
</slide-content>`,
    options: `<slide-content name="Example 7" [loop]="false" bullets [height]="400" [animation]="{ disabled: true }">
  ...
</slide-content>`,
    interaction: `<slide-content
  name="Example 8"
  [nav]="true"
  [pauseOnHover]="false"
  [swipe]="false"
  [keyboard]="false"
  [animation]="{ time: 3000 }"
>
  ...
</slide-content>`,
    change: `<slide-content name="Example 9" [nav]="true" (change)="changeIndex = $event">
  ...
</slide-content>`,
    css: `.my-slides {
  --slidecontent-height: 250px;
  --slidecontent-radius: 24px;
  --slidecontent-transition: 1s;
  --slidecontent-button-color: #dd0031;
  --slidecontent-bullet-active-color: #dd0031;
  --slidecontent-title-color: #fff;
  --slidecontent-title-background: rgba(221, 0, 49, 0.6);
}`,
    customVariant: `<slide-content class="my-glass" variant="glass" [nav]="true" fullscreen>...</slide-content>

.my-glass {
  --slidecontent-bullet-active-color: #dd0031;
  --slidecontent-fullscreen-background: #1f0b10;
}`,
    link: `<slide-content name="Example 12" [nav]="true">
  <slide-item
    title="slidecontent-angular on npm"
    img="assets/new-york.jpg"
    url="https://www.npmjs.com/package/slidecontent-angular"
    target="_blank"
  />
  <slide-item title="Moto Life" img="assets/motorcycle.jpg" [titleHidden]="true" />
</slide-content>`,
    labels: `<slide-content
  name="Exemplo 13"
  [nav]="true"
  fullscreen
  labelPrev="Slide anterior"
  labelNext="Próximo slide"
  labelBullet="Ir para o slide"
  labelFullscreen="Tela cheia"
  labelExitFullscreen="Sair da tela cheia"
>
  ...
</slide-content>`,
    module: `import { NgModule } from '@angular/core';
import { SlideContentAngular } from 'slidecontent-angular';

@NgModule({
  imports: [SlideContentAngular],
})
export class AppModule {}`,
  };
  public readonly variants = [
    { name: 'dark', description: 'Dark background, dark buttons and a white active bullet.' },
    { name: 'minimal', description: 'Buttons without background, thin line bullets and square corners.' },
    { name: 'rounded', description: 'Large corners and dot bullets with a long active dot.' },
    { name: 'glass', description: 'Frosted translucent buttons and dot bullets.' },
  ] as const;
  public changeIndex = 0;
  public fullscreenOn = false;

  variantCode(name: string) {
    return `<slide-content variant="${name}" [nav]="true" fullscreen>
  ...
</slide-content>`;
  }

  public appVersion = pkg.version;
  public angularVersion = pkg.dependencies['@angular/core'].replace('^', '');
  public configNucleus = {
    name: 'slidecontent-angular',
    packageManagers: ['pnpm', 'yarn', 'bun'],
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
