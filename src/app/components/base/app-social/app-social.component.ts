import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-social',
    templateUrl: './app-social.component.html',
    styleUrls: ['./app-social.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppSocialComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
