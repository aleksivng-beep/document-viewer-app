export interface DocumentPage {
  number: number;
  imageUrl: string;
}

export interface Document {
  name: string;
  pages: DocumentPage[];
}

export interface Annotation {
  id: string;
  text: string;
  x: number;
  y: number;
  pageNumber: number;
}

export interface DocumentWithAnnotations extends Document {
  annotations: Annotation[];
}
