import { Component, input, output, signal } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { Annotation } from "../../models/document.model";

@Component({
  selector: "app-annotation",
  imports: [MatIconModule, MatButtonModule],
  templateUrl: "./annotation.component.html",
  styleUrl: "./annotation.component.scss",
  host: {
    "(document:mousemove)": "onMouseMove($event)",
    "(document:mouseup)": "onMouseUp()",
  },
})
export class AnnotationComponent {
  annotation = input.required<Annotation>();
  zoomLevel = input<number>(1);
  positionChange = output<{ x: number; y: number }>();
  delete = output<void>();

  isDragging = signal<boolean>(false);
  private dragStartX = signal<number>(0);
  private dragStartY = signal<number>(0);
  private initialX = signal<number>(0);
  private initialY = signal<number>(0);

  onMouseDown(event: MouseEvent): void {
    event.stopPropagation();
    this.isDragging.set(true);
    this.dragStartX.set(event.clientX);
    this.dragStartY.set(event.clientY);
    this.initialX.set(this.annotation().x);
    this.initialY.set(this.annotation().y);
  }

  onMouseMove(event: MouseEvent): void {
    if (this.isDragging()) {
      event.preventDefault();
      const deltaX = (event.clientX - this.dragStartX()) / this.zoomLevel();
      const deltaY = (event.clientY - this.dragStartY()) / this.zoomLevel();

      const newX = this.initialX() + deltaX;
      const newY = this.initialY() + deltaY;

      this.positionChange.emit({ x: newX, y: newY });
    }
  }

  onMouseUp(): void {
    this.isDragging.set(false);
  }

  onDelete(event: MouseEvent): void {
    event.stopPropagation();
    this.delete.emit();
  }
}
