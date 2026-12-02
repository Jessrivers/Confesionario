import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgregarCarro } from './agregar-carro';

describe('AgregarCarro', () => {
  let component: AgregarCarro;
  let fixture: ComponentFixture<AgregarCarro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarCarro],
    }).compileComponents();

    fixture = TestBed.createComponent(AgregarCarro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
