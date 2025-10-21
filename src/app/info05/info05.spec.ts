import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Info05 } from './info05';

describe('Info05', () => {
  let component: Info05;
  let fixture: ComponentFixture<Info05>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Info05]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Info05);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
