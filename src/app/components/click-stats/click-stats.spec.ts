import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClickStats } from './click-stats';

describe('ClickStats', () => {
  let component: ClickStats;
  let fixture: ComponentFixture<ClickStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClickStats]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClickStats);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
