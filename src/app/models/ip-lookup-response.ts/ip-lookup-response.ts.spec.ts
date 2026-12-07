import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpLookupResponseTs } from './ip-lookup-response.ts';

describe('IpLookupResponseTs', () => {
  let component: IpLookupResponseTs;
  let fixture: ComponentFixture<IpLookupResponseTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpLookupResponseTs],
    }).compileComponents();

    fixture = TestBed.createComponent(IpLookupResponseTs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
