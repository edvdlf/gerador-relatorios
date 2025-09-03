import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketsFilterBarComponent } from './tickets-filter-bar.component';

describe('TicketsFilterBarComponent', () => {
  let component: TicketsFilterBarComponent;
  let fixture: ComponentFixture<TicketsFilterBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsFilterBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketsFilterBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
