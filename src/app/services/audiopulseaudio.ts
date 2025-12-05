import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LinkRequest } from '../model/LinkRequest.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AudiopulseAudio {

  private readonly BASE_URL = "http://localhost:8080";

  constructor(private httpClient: HttpClient) {}

  download(link: LinkRequest): Observable<Blob> {
    return this.httpClient.post(`${this.BASE_URL}/audio/download`, link, {
      responseType: 'blob'
    });
  }
}
