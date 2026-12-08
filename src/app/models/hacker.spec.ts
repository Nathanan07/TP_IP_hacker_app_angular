import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hacker } from './hacker';



describe('Hacker', () => {
  let component: Hacker;
  let fixture: ComponentFixture<Hacker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hacker],
    }).compileComponents();

    fixture = TestBed.createComponent(Hacker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
