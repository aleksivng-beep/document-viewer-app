import { Component, signal, computed, inject, model } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { switchMap, of } from "rxjs";
import { DocumentService } from "../../services/document.service";
import { Document, Annotation } from "../../models/document.model";
import { AnnotationComponent } from "../annotation/annotation.component";

@Component({
  selector: "app-document-viewer",
  imports: [
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatInputModule,
    MatFormFieldModule,
    AnnotationComponent,
  ],
  templateUrl: "./document-viewer.component.html",
  styleUrl: "./document-viewer.component.scss",
})
export class DocumentViewerComponent {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly documentService = inject(DocumentService);

  annotations = signal<Annotation[]>([]);
  zoomLevel = signal<number>(1);
  isAddingAnnotation = signal<boolean>(false);
  newAnnotationText = model<string>("");

  private readonly params = toSignal(this.activatedRoute.params, {
    initialValue: {} as Record<string, string>,
  });

  readonly documentId = computed(() => this.params()["id"] ?? "");

  readonly document = toSignal(
    this.activatedRoute.params.pipe(
      switchMap((params) => {
        const id = params["id"];
        if (!id) return of(null);
        return this.documentService.getDocument(id);
      }),
    ),
    { initialValue: null },
  );

  zoomIn(): void {
    this.zoomLevel.update((level) => Math.min(level + 0.1, 3));
  }

  zoomOut(): void {
    this.zoomLevel.update((level) => Math.max(level - 0.1, 0.5));
  }

  startAddingAnnotation(): void {
    if (this.newAnnotationText()?.trim()) {
      this.isAddingAnnotation.set(true);
    }
  }

  onPageClick(event: MouseEvent, pageNumber: number): void {
    if (this.isAddingAnnotation() && this.newAnnotationText()?.trim()) {
      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();

      const annotation: Annotation = {
        id: this.generateId(),
        text: this.newAnnotationText(),
        x: (event.clientX - rect.left) / this.zoomLevel(),
        y: (event.clientY - rect.top) / this.zoomLevel(),
        pageNumber: pageNumber,
      };

      this.annotations.update((annotations) => [...annotations, annotation]);
      this.newAnnotationText.set("");
      this.isAddingAnnotation.set(false);
    }
  }

  onAnnotationMove(
    annotation: Annotation,
    newPosition: { x: number; y: number },
  ): void {
    this.annotations.update((annotations) =>
      annotations.map((a) =>
        a.id === annotation.id
          ? { ...a, x: newPosition.x, y: newPosition.y }
          : a,
      ),
    );
  }

  deleteAnnotation(id: string): void {
    this.annotations.update((annotations) =>
      annotations.filter((a) => a.id !== id),
    );
  }

  saveDocument(): void {
    const doc = this.document();
    if (!doc) return;

    const documentWithAnnotations = {
      ...doc,
      annotations: this.annotations(),
    };
    console.log(
      "Document with annotations:",
      JSON.stringify(documentWithAnnotations, null, 2),
    );
  }

  getAnnotationsForPage(pageNumber: number): Annotation[] {
    return this.annotations().filter((a) => a.pageNumber === pageNumber);
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
  }
}
