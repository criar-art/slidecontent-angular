import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-logo',
    templateUrl: './app-logo.component.html',
    styleUrl: './app-logo.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppLogoComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
