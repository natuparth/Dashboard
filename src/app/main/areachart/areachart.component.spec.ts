import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgApexchartsModule } from 'ng-apexcharts';
import { AreachartComponent } from './areachart.component';

describe('AreachartComponent', () => {
  let component: AreachartComponent;
  let fixture: ComponentFixture<AreachartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgApexchartsModule],
      declarations: [ AreachartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AreachartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
