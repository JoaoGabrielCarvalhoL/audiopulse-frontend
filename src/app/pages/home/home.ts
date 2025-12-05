import { LinkRequest } from './../../model/LinkRequest.model';
import { AudiopulseStatistics } from './../../services/audiopulsestatitiscs';
import { Component } from '@angular/core';
import { MediaDetails } from '../../model/MediaDetails.model';
import { AudiopulseAudio } from '../../services/audiopulseaudio';
import { AudiopulseVideo } from '../../services/audiopulsevideo';
import { FormsModule } from '@angular/forms';
import { saveAs } from "file-saver";
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    CommonModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  public url: string = "";
  public media?: MediaDetails;
  public isLoading: boolean = false;

  constructor(private statisticsService: AudiopulseStatistics,
              private videoService: AudiopulseVideo,
              private audioService: AudiopulseAudio,
              private toastr: ToastrService) {

  }

  public getMediaFromUrl(): void {
    const request: LinkRequest = { url: this.url };
    this.isLoading = true;
    this.statisticsService.getInformations(request)
      .subscribe({
        next: (response: MediaDetails) => {
          this.media = response;
          this.toastr.success("Informações obtidas com sucesso!");
          this.isLoading = false;
        },
        error: (error) => {
          this.toastr.error("Erro ao buscar informações do link.");
          this.isLoading = false;
        }
      });
  }

  public downloadAudio(): void {
    const request: LinkRequest = { url: this.url };
    this.isLoading = true;
    this.audioService.download(request)
      .subscribe({
        next: (response: Blob) => {
          saveAs(response, `${this.media?.title}.mp3` );
          this.toastr.success("Download do áudio concluído com sucesso!");
          this.isLoading = false;
        },
        error: (error) => {
          this.toastr.error("Erro ao realizar o download do áudio. Tente novamente mais tarde.");
          this.isLoading = false;
        }
      });
  }

  public downloadVideo(): void {
    const request: LinkRequest = { url: this.url };
    this.isLoading = true;
    this.videoService.download(request)
      .subscribe({
        next: (response: Blob) => {
          saveAs(response, `${this.media?.title}.mp4`);
          this.toastr.success("Download do vídeo concluído com sucesso!");
          this.isLoading = false;
        },
        error: (error) => {
          this.toastr.error("Erro ao realizar o download do vídeo. Tente novamente mais tarde.");
          this.isLoading = false;
        }
      });
  }
}
