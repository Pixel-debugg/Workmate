import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Postjob } from './postjob';

describe('Postjob', () => {
  let component: Postjob;
  let fixture: ComponentFixture<Postjob>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Postjob],
    }).compileComponents();

    fixture = TestBed.createComponent(Postjob);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
