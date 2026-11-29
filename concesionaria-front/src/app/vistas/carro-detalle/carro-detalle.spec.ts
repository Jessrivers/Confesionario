import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarroDetalle } from './carro-detalle';

describe('CarroDetalle', () => {
  let component: CarroDetalle;
  let fixture: ComponentFixture<CarroDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarroDetalle],
    }).compileComponents();

    fixture = TestBed.createComponent(CarroDetalle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
