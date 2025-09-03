import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfiguracaoUrlComponent } from './configuracao-url.component';

describe('ConfiguracaoUrlComponent', () => {
  let component: ConfiguracaoUrlComponent;
  let fixture: ComponentFixture<ConfiguracaoUrlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfiguracaoUrlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfiguracaoUrlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
