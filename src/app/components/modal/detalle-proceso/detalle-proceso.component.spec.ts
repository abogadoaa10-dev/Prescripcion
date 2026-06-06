import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcesoDetalleModalComponent } from './detalle-proceso.component';

describe('GenerarNovedadComponent', () => {
  let component: ProcesoDetalleModalComponent;
  let fixture: ComponentFixture<ProcesoDetalleModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcesoDetalleModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcesoDetalleModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
