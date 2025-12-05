import { TestBed } from '@angular/core/testing';

import { AudiopulseStatistics } from './audiopulsestatitiscs';

describe('Audiopulse', () => {
  let service: AudiopulseStatistics;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AudiopulseStatistics);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
