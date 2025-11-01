import { TestBed } from '@angular/core/testing';

import { AuthSubmissionService } from './auth-submission.service';

describe('AuthSubmissionService', () => {
  let service: AuthSubmissionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthSubmissionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
