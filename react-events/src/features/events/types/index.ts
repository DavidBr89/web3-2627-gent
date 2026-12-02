interface TMImage {
  url: string;
  width: number;
  height: number;
}

export interface TMEvent {
  id: string;
  name: string;
  description: string;
  images: TMImage[];
}

export interface TMResponse {
  _embedded: {
    events: TMEvent[];
  };
}
