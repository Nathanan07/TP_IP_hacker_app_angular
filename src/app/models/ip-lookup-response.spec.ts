import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpLookupResponse } from './ip-lookup-response';

describe('IpLookupResponse', () => {
  let component: IpLookupResponse;
  let fixture: ComponentFixture<IpLookupResponse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpLookupResponse],
    }).compileComponents();

    fixture = TestBed.createComponent(IpLookupResponse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
