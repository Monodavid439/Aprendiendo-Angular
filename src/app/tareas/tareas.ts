import { Component } from '@angular/core';

@Component({
  selector: 'app-tareas',
  standalone: false,
  templateUrl: './tareas.html',
  styleUrls: ['./tareas.scss']
})
export class Tareas {
  tarea: string = "";
  estado: string = "Pendiente";

  marcarComoCompletada() {
    this.estado = "Completada";
  }
}
