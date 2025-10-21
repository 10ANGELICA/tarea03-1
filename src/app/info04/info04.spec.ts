import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Info04 } from './info04';

describe('Info04', () => {
  let component: Info04;
  let fixture: ComponentFixture<Info04>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Info04]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Info04);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
