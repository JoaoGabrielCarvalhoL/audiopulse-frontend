import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LinkRequest } from '../model/LinkRequest.model';
import { MediaDetails } from '../model/MediaDetails.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AudiopulseStatistics {

  private readonly BASE_URL = "http://localhost:8080";

  constructor(private httpClient: HttpClient) {}

  getInformations(link: LinkRequest) : Observable<MediaDetails> {
    return this.httpClient.post<MediaDetails>(`${this.BASE_URL}/statistics`,  link );
  }

}
