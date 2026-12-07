import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HackerTs } from './hacker.ts';

describe('HackerTs', () => {
  let component: HackerTs;
  let fixture: ComponentFixture<HackerTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HackerTs],
    }).compileComponents();

    fixture = TestBed.createComponent(HackerTs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
