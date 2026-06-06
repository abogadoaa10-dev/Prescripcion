/* eslint-disable @typescript-eslint/no-explicit-any */
// angular import
import { DecimalPipe } from '@angular/common';
import { Component, AfterViewInit, QueryList, ViewChildren, OnInit, TemplateRef, inject } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database';
import { NgbAccordionModule, NgbDropdownConfig, NgbDropdownModule, NgbHighlight, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of, Subscription } from 'rxjs';
import { NgbdSortableHeader, SortEvent } from 'src/app/directives/sort-table.directive';
import { FilterableTable } from 'src/app/directives/sort/filterable-table';


// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { NgbDatepickerModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { ProcessesService } from 'src/app/services/processes/processes.service';
import { AuthService } from 'src/app/services/auth/auth.service';

const compare = (v1: string | number, v2: string | number) => (v1 < v2 ? -1 : v1 > v2 ? 1 : 0);

@Component({
  selector: 'app-processes',
  standalone: true,
  imports: [SharedModule, NgbDropdownModule, NgbAccordionModule, NgbdSortableHeader, DecimalPipe, NgbHighlight, NgbdSortableHeader, NgbPaginationModule],
  providers: [NgbDropdownConfig, NgbAccordionModule, DecimalPipe, FilterableTable],
  templateUrl: './processes.component.html',
  styleUrls: ['./processes.component.scss']
})
export default class ProcessesComponent {

  processes: any[] = [];
  userData: any = null;
  private subscription!: Subscription;

  constructor(public router: Router, private processesService: ProcessesService, private authService: AuthService) {
    this.searchProcesses();
  }

  ngOnInit(): void {
    this.subscription = this.authService.userData$.subscribe(data => {
      this.userData = data;
      console.log('UserData cambió:', data);
    });
    this.userData = this.authService.getUserData();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }


  searchProcesses() {
    this.processesService.searchProcesses().then(processes => {
      console.log("Procesos encontrados:", processes);
      this.processes = processes;
    });
  }
  // Removed duplicate ngOnInit
 verDetalle(id: string) {
    this.router.navigate(['/mis-procesos', id]);
  }
}
