/* eslint-disable @typescript-eslint/no-explicit-any */
// angular import
import { DecimalPipe } from '@angular/common';
import { Component, AfterViewInit, QueryList, ViewChildren, OnInit, TemplateRef, inject } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database';
import { ActivatedRoute } from '@angular/router';
import { NgbAccordionModule, NgbDropdownConfig, NgbDropdownModule, NgbHighlight, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { NgbdSortableHeader, SortEvent } from 'src/app/directives/sort-table.directive';
import { FilterableTable } from 'src/app/directives/sort/filterable-table';
import { ProcessesService } from 'src/app/services/processes/processes.service';


// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';

const compare = (v1: string | number, v2: string | number) => (v1 < v2 ? -1 : v1 > v2 ? 1 : 0);

@Component({
  selector: 'app-processes-detail',
  standalone: true,
  imports: [SharedModule, NgbDropdownModule, NgbAccordionModule, NgbdSortableHeader, DecimalPipe, NgbHighlight, NgbdSortableHeader, NgbPaginationModule],
  providers: [NgbDropdownConfig, NgbAccordionModule, DecimalPipe, FilterableTable],
  templateUrl: './processes-detail.component.html',
  styleUrls: ['./processes-detail.component.scss']
})
export default class ProcessesDetailComponent {


  idRadicado: string = "";
  proceso: any = null;
  constructor(public db: AngularFireDatabase, public tableService: FilterableTable, private route: ActivatedRoute, private processService: ProcessesService
  ) {

    this.idRadicado = this.route.snapshot.paramMap.get('id') || '';

    this.obtenerProcesoUsuario();



  }

  ngOnInit(): void {
  }

  obtenerProcesoUsuario() {
    console.log("Buscando proceso con ID:", this.idRadicado);
    this.processService.getProcessById(this.idRadicado).then((data) => {
      console.log("Proceso encontrado:", data);
      this.proceso = data;
    });
  }

  volver() {
    window.history.back();
  }

  getProgressClass(): string {
  switch (this.proceso?.estadoActual) {
    case 'PROCESO INICIADO':
      return 'progress-step-1';

    case 'TUTELA':
      return 'progress-step-2';

    case 'DESCARGA SIMIT':
      return 'progress-step-3';

    case 'Exitoso':
      return 'progress-step-4';

    case 'Negado':
      return 'progress-step-4';

    default:
      return 'progress-step-1';
  }
}
}
