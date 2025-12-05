import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoInfoCard } from './video-info-card';

describe('VideoInfoCard', () => {
  let component: VideoInfoCard;
  let fixture: ComponentFixture<VideoInfoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoInfoCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoInfoCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
