import { TestBed } from '@angular/core/testing';

import { AudiopulseVideo } from './audiopulsevideo';

describe('Audiopulsevideo', () => {
  let service: AudiopulseVideo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AudiopulseVideo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
