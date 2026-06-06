import { DecimalPipe, CommonModule } from '@angular/common';
import { Component, inject, Input, signal, WritableSignal } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ModalDismissReasons, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CurrencyMaskModule } from 'ng2-currency-mask';

@Component({
  selector: 'app-detalle-proceso',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyMaskModule],
  templateUrl: './detalle-proceso.component.html',
  styleUrl: './detalle-proceso.component.scss'
})
export class ProcesoDetalleModalComponent {
  @Input() public usuario: any;
  closeResult: WritableSignal<string> = signal('');

  activeModal = inject(NgbActiveModal);

  novedadForm: FormGroup;

  constructor() {
    this.novedadForm = new FormGroup({
      novedad: new FormControl(''),
    });
  }

  ngOnInit() {
    console.log('Proceso recibido en el modal:', this.usuario);

    //SOLO PARA OBLIGACIONES MENSUALES

  }

  ngAfterViewInit() {

  }






  getFechaActual(): string {
    const date = new Date();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${year}-${month}-${day}`;
  }
}
