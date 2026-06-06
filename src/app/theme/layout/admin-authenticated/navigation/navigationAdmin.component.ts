// Angular Import
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-navigation-admin',
  templateUrl: './navigationAdmin.component.html',
  styleUrls: ['./navigationAdmin.component.scss']
})
export class NavigationAdminComponent {
  // public props
  windowWidth: number;
  @Output() NavMobCollapse = new EventEmitter();

  // constructor
  constructor() {
    this.windowWidth = window.innerWidth;
  }

  // public method
  navMobCollapse() {
    if (this.windowWidth < 992) {
      this.NavMobCollapse.emit();
    }
  }
}
