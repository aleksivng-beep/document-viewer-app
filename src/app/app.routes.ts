import { Routes } from "@angular/router";
import { DocumentViewerComponent } from "./components/document-viewer/document-viewer.component";

export const routes: Routes = [
  { path: "", redirectTo: "/document/1", pathMatch: "full" },
  {
    path: "document/:id",
    loadComponent: () =>
      import("./components/document-viewer/document-viewer.component").then(
        (m) => m.DocumentViewerComponent,
      ),
  },
];
