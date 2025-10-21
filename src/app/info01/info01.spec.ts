import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Info01 } from './info01';

describe('Info01', () => {
  let component: Info01;
  let fixture: ComponentFixture<Info01>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Info01]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Info01);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
