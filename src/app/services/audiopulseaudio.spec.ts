import { TestBed } from '@angular/core/testing';

import { AudiopulseAudio } from './audiopulseaudio';

describe('Audiopulseaudio', () => {
  let service: AudiopulseAudio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AudiopulseAudio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
