import { Thumbnail } from "./Thumbnail.model";

export interface MediaDetails {
  title: string;
  description: string;
  duration: number;
  uploader: string;
  thumbnails?: Thumbnail[];
}
