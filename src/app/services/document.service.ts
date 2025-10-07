import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, catchError, throwError } from "rxjs";
import { Document } from "../models/document.model";

@Injectable({
  providedIn: "root",
})
export class DocumentService {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = "assets";

  getDocument(id: string): Observable<Document> {
    return this.httpClient
      .get<Document>(`${this.baseUrl}/mock-document.json`)
      .pipe(
        catchError((error) => {
          console.error(`Failed to load document ${id}:`, error);
          return throwError(() => new Error(`Failed to load document ${id}`));
        }),
      );
  }
}
