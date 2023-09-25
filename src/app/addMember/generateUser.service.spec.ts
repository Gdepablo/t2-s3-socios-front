/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { GenerateUserService } from './generateUser.service';

describe('Service: GenerateUser', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [GenerateUserService]
    });
  });

  it('should ...', inject([GenerateUserService], (service: GenerateUserService) => {
    expect(service).toBeTruthy();
  }));
});
