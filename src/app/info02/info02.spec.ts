import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Info02 } from './info02';

describe('Info02', () => {
  let component: Info02;
  let fixture: ComponentFixture<Info02>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Info02]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Info02);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
