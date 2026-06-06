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
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import * as XLSX from 'xlsx';
import { ProcesoDetalleModalComponent } from 'src/app/components/modal/detalle-proceso/detalle-proceso.component';
import { MaviseLoadService } from 'src/app/services/mavise-load/mavise-load.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';

const compare = (v1: string | number, v2: string | number) => (v1 < v2 ? -1 : v1 > v2 ? 1 : 0);

@Component({
  selector: 'app-masive-load',
  standalone: true,
  imports: [SharedModule, NgbDropdownModule, NgbAccordionModule, NgbdSortableHeader, DecimalPipe, NgbHighlight, NgbdSortableHeader, NgbPaginationModule],
  providers: [NgbDropdownConfig, NgbAccordionModule, DecimalPipe, FilterableTable],
  templateUrl: './masive-load.component.html',
  styleUrls: ['./masive-load.component.scss']
})
export default class MasiveLoadComponent {

  dataExcelUsers: any[] = [];
  dataExcelProcess: any[] = [];
  procesosSinAsociar: any[] = [];
  procesosAsociados: any[] = [];
  cardExpansive = "cardExpansive"
  dataeExcelListosCarga: any[] = [];
  dataExcelListoCargaProcess: any[] = [];
  private modalService = inject(NgbModal);

  userProcesses: any[] = [];

  constructor(public db: AngularFireDatabase, public tableService: FilterableTable, private loadService: MaviseLoadService, private loader: NgxUiLoaderService) {
    this.userProcesses = this.loadService.getUsersWithProcessesData();
    console.log('Procesos obtenidos del servicio para comparación:', this.userProcesses);
  }

  ngOnInit(): void {

  } async loadUserInfo(wb: XLSX.WorkBook): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        const wsname: string = wb.SheetNames[0];
        const ws: XLSX.WorkSheet = wb.Sheets[wsname];

        /* Convertir los datos de la hoja a JSON */
        const data = XLSX.utils.sheet_to_json(ws);
        console.log('Datos sin procesar del Excel usuarios:', data);

        this.dataExcelUsers = data.map((item: any) => {
          return {
            fecha: this.excelSerialToDate(item.Fecha_creacion_cliente) || this.excelSerialToDate(item.__EMPTY) || "",
            identificacion: String(item.id_cliente) || "",
            nombres: item.nombres || item.__EMPTY_2 || "",
            celular: item.celular || "",
            correo: item.correo_electronico || "",
            direccion: item.direccion || "",
            municipio: item.ciudad_municipio || "",
            fechaCarga: new Date()

          };
        });



        console.log('Datos del Excel Usuarios:', this.dataExcelUsers);

        resolve();
      } catch (error) {
        reject(error);
      }
    });
  }

  excelSerialToDate(serial: number): string {
    if (!serial) return '';

    // Ajuste correcto evitando desfase por zona horaria
    const utcDays = Math.floor(serial - 25569);
    const utcValue = utcDays * 86400;
    const dateInfo = new Date(utcValue * 1000);

    const day = String(dateInfo.getUTCDate()).padStart(2, '0');
    const month = String(dateInfo.getUTCMonth() + 1).padStart(2, '0');
    const year = dateInfo.getUTCFullYear();

    return `${day}/${month}/${year}`;
  }

  async loadProcessesInfo(wb: XLSX.WorkBook): Promise<void> {
    try {
      const wsname: string = wb.SheetNames[1];
      const ws: XLSX.WorkSheet = wb.Sheets[wsname];

      /* Convertir los datos de la hoja a JSON */
      const data = XLSX.utils.sheet_to_json(ws);
      console.log('Datos sin procesar del Excel Procesos:', data);

      for (const item of data as any[]) {
        let condicion =
          item.__EMPTY_17 !== ""
            ? item.__EMPTY_17
            : item.__EMPTY_19 === "SI"
              ? "DESCARGA SIMIT"
              : (item.__EMPTY_19 === "NO" || item.__EMPTY_19 === "") &&
                item.__EMPTY_16 === "SI"
                ? "TUTELA"
                : "PROCESO INICIADO";

        let fechaCarga: any = "";
        let fecha_modificacion: any = "";
        let fechaRadicado = this.excelSerialToDate(item.fecha_radicado);
        let listoCarga = false;
        let userFind: any = null;
        let fecha_modificacionExcel = null;
        let fecha_ModificacionDb = null;
        let clienteNuevo = false;
        if (this.userProcesses.length === 0) {
          listoCarga = true;
          fechaCarga = new Date().toLocaleDateString();
          fecha_modificacion = new Date().toLocaleDateString();
        } else {
          userFind = this.userProcesses.find(
            (p) =>
              p.identificacion === String(item.id_cliente) &&
              p.radicado === item.nro_radicado
          );
        }

        if (userFind) {
          fechaCarga = userFind?.fechaCarga;
          fecha_modificacion = userFind?.fecha_modificacion;

          item.fecha_actualizacion = this.excelSerialToDate(
            item.fecha_actualizacion
          );

          fecha_ModificacionDb = new Date(
            fecha_modificacion.split('/').reverse().join('-')
          );

          if(userFind.identificacion==="1068586917"){
            console.log('Fecha de modificación en DB para el usuario encontrado:', fecha_ModificacionDb);
          }

          let day = Number(item.fecha_actualizacion.split('/')[0]);
          let month = Number(item.fecha_actualizacion.split('/')[1]);
          let year = item.fecha_actualizacion.split('/')[2];

          fecha_modificacionExcel = new Date(
            `${year}-${month}-${day}`
          );

          fecha_modificacionExcel.setHours(0, 0, 0, 0);

          console.log(
            'Comparando fechas para el proceso:',
            item.nro_radicado
          );
          console.log(
            'Fecha de modificación en Excel:',
            fecha_modificacionExcel
          );
          console.log(
            'Fecha de modificación en DB:',
            fecha_ModificacionDb
          );



          if (
            fecha_modificacionExcel > fecha_ModificacionDb &&
            !listoCarga
          ) {
            listoCarga = true;
            fechaCarga = new Date().toLocaleDateString();

            fecha_modificacion = fecha_modificacionExcel.toLocaleDateString();
          }
        }else {
          listoCarga = true;
          fechaCarga = new Date().toLocaleDateString();
          fecha_modificacion = new Date().toLocaleDateString();

        }

        this.dataExcelProcess.push({
          fecha: fechaRadicado || "",
          identificacion: String(item.id_cliente) || "",
          municipio: item.municipio || "",
          radicado: item.nro_radicado || "",
          proceso: item.proceso || "",
          tipoProceso: item.tipo_proceso || "",
          numeroMultas: item.nro_infracciones || "",
          alcholemia: item.tiene_alcoholemia || "",
          valorMulta: item.valor_unit_multa || "",
          tutela: item.tutela || "",
          resultado: item.Resultado || "",
          descargaSimit: item.Descarga_SIMIT || "",
          numeroMultasExoneradas:
            item.numero_multas_eliminadas || "",
          estado: item.Estado || "",
          fecha_modificacion: fecha_modificacion,
          listoCarga: listoCarga,
          estadoActual:
            item.resultado && item.resultado !== ""
              ? item.resultado
              : item.Descarga_SIMIT === "SI"
                ? "DESCARGA SIMIT"
                : (item.Descarga_SIMIT === "NO" ||
                  item.Descarga_SIMIT === "") &&
                  item.tutela === "SI"
                  ? "TUTELA"
                  : "PROCESO INICIADO",
          fechaCarga: fechaCarga,
          fecha_modificacionExcel:fecha_modificacionExcel,
          fecha_ModificacionDb:fecha_ModificacionDb
        });
      }



      console.log(
        'Datos del Excel Procesos:',
        this.dataExcelProcess
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async consolidarCargaDeDatos(users: any[], processes: any[]) {
    console.log('Consolidando datos...');

    this.procesosSinAsociar = processes.filter(process => {
      const usuarioRelacionado = users.find(user => user.identificacion === process.identificacion);
      return !usuarioRelacionado;
    });

    this.procesosAsociados = processes.filter(process => {
      const usuarioRelacionado = users.find(user => user.identificacion === process.identificacion);
      return usuarioRelacionado;
    });

    console.log('Procesos sin asociar a ningún usuario:', this.procesosSinAsociar);
    this.dataExcelUsers = users.map(user => {
      const procesosUsuario = processes.filter(process => process.identificacion === user.identificacion);


      return {
        ...user,
        procesos: procesosUsuario,
        listoCarga: procesosUsuario.length > 0 && procesosUsuario.find(p => p.listoCarga) ? true : false
      };
    });


    console.log('usuarios consolidados con procesos:', this.dataExcelUsers);
    this.dataeExcelListosCarga = await this.dataExcelUsers.filter(p => p.listoCarga)
    this.dataExcelListoCargaProcess = this.dataExcelProcess.filter(p => p.listoCarga)

    return this.dataExcelUsers;
  }


  onFileChange(event: any): void {
    this.loader.start();
    const target: DataTransfer = event.target as DataTransfer;

    if (target.files.length !== 1) {
      throw new Error('No se pueden cargar múltiples archivos');
    }

    const reader: FileReader = new FileReader();

    reader.onload = async (e: any) => {
      try {
        /* Leer el libro de trabajo */
        const bstr: string = e.target.result;
        const wb: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary' });

        /* Esperar a que ambas funciones terminen */
        await Promise.all([
          this.loadUserInfo(wb),
          this.loadProcessesInfo(wb)

        ]);

        /* Consolidar solo después de completar ambas cargas */
        const dataConsolidada = this.consolidarCargaDeDatos(
          this.dataExcelUsers,
          this.dataExcelProcess
        );

        console.log('Datos consolidados:', dataConsolidada);
        console.log('Datos del Excel Usuarios:', this.dataExcelUsers);

        // Si deseas guardar:
        // this.dataConsolidada = dataConsolidada;

      } catch (error) {
        console.error('Error procesando archivo Excel:', error);
      } finally {
        this.loader.stop();
      }
    };

    reader.readAsBinaryString(target.files[0]);
  }

  verDetalleProceso(usuario: any) {
    if (!usuario.procesos || usuario.procesos.length === 0) {
      alert('Este usuario no tiene procesos asociados.');
      return;
    }
    console.log('Mostrando procesos del  usaurio:', usuario);
    const modalRef = this.modalService.open(ProcesoDetalleModalComponent, { size: 'xl' });
    modalRef.componentInstance.usuario = usuario;
  }


  async cargar() {
    this.loader.start();

    try {
      for (const user of this.dataExcelUsers) {
        console.log('Cargando datos para el usuario:', user);

        const result = await this.loadService.loadRegister(
          user,
          user.procesos
        );

        if (result) {
          console.log('Carga de datos exitosa');
        } else {
          console.log('Error en la carga de datos');
        }
      }
    } catch (error) {
      console.error('Error general en la carga:', error);
    } finally {
      this.loader.stop(); // Se detiene solo cuando todo termina
    }
  }

}
