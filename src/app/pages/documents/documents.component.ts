/* eslint-disable @typescript-eslint/no-explicit-any */
// angular import
import { DecimalPipe, formatDate } from '@angular/common';
import { Component, AfterViewInit, QueryList, ViewChildren, OnInit, TemplateRef, inject } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database';
import { NgbAccordionModule, NgbCalendar, NgbDate, NgbDropdownConfig, NgbDropdownModule, NgbHighlight, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { NgbdSortableHeader, SortEvent } from 'src/app/directives/sort-table.directive';
import { FilterableTable } from 'src/app/directives/sort/filterable-table';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';

import * as XLSX from 'xlsx';


const compare = (v1: string | number, v2: string | number) => (v1 < v2 ? -1 : v1 > v2 ? 1 : 0);

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [SharedModule, NgbDropdownModule, NgbAccordionModule, NgbdSortableHeader, DecimalPipe, NgbHighlight, NgbdSortableHeader, NgbPaginationModule],
  providers: [NgbDropdownConfig, NgbAccordionModule, DecimalPipe, FilterableTable],
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.scss']
})
export default class DocumentsComponent {

  obligaciones$: Observable<any[]> = of([]);
  pagos$: Observable<any[]> = of([]);

  totalObligaciones: number = 0;
  totalPagosDomicilio: number = 0;
totalPagosCaja: number = 0;
totalGastosVarios: number = 0;
totalGastosJulian: number = 0;
  tipoGastos: any[] = [
    { id: 1, nombre: 'Domicilio', img: 'assets/images/domicilio.png', valor: this.totalPagosDomicilio , width:80, colorClass:'bg-c-yellow', concepto: '5296', aplicaFiltro:true  },
    { id: 2, nombre: 'Caja usa', img: 'assets/images/box.png', valor: 5000, width:80, colorClass:'bg-c-yellow', concepto: '5298',aplicaFiltro:true  },
    { id: 3, nombre: 'Gastos varios', img: 'assets/images/gasto.png' , valor: 5000 , width:80, colorClass:'bg-c-red', concepto : '5299',aplicaFiltro:true   },
    { id: 4, nombre: 'Gastos JULIAN', img: 'assets/images/julian.png' , valor: 5000 ,width:80,  colorClass:'bg-c-red',concepto : '5300',aplicaFiltro:true   },
    { id: 5, nombre: 'Obligaciones mensuales', img: 'assets/images/obligacion.png' , width:60, valor: this.totalObligaciones , colorClass:'bg-c-blue',  concepto: '5301' },
  ]
fechainicio=''
fechafin=''

  constructor(public db: AngularFireDatabase, public tableService: FilterableTable) {

  }

  ngOnInit(): void {

  }




  obtenerPagos(){

  }

}
