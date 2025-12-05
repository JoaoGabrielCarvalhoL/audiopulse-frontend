import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LinkRequest } from '../model/LinkRequest.model';

@Injectable({
  providedIn: 'root',
})
export class AudiopulseVideo {

  private readonly BASE_URL = "http://localhost:8080";

  constructor(private httpClient: HttpClient) {}

  download(link: LinkRequest): Observable<Blob> {
      return this.httpClient.post(`${this.BASE_URL}/video/download`, link, {
        responseType: 'blob'
      });
    }
}
