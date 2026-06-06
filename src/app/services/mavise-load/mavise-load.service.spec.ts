import { TestBed } from '@angular/core/testing';

import { MaviseLoadService } from './mavise-load.service';

describe('MaviseLoadService', () => {
  let service: MaviseLoadService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MaviseLoadService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
