import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Info03 } from './info03';

describe('Info03', () => {
  let component: Info03;
  let fixture: ComponentFixture<Info03>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Info03]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Info03);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
