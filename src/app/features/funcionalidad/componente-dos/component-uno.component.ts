import { Component, OnInit } from '@angular/core';
import { isAndroid, isIOS } from '@nativescript/core';

@Component({
  selector: 'ns-componente-uno',
  templateUrl: './componente-uno.component.html',
  styleUrls: ['./componente-uno.component.css']
})
export class ComponenteUnoComponent implements OnInit {
  items: string[] = [];
  plataformaMensaje: string;

  ngOnInit() {
    this.items = ['Elemento 1', 'Elemento 2', 'Elemento 3'];

    if (isAndroid) {
      this.plataformaMensaje = 'Ejecutando en Android';
    } else if (isIOS) {
      this.plataformaMensaje = 'Ejecutando en iOS';
    } else {
      this.plataformaMensaje = 'Plataforma desconocida';
    }
  }
}
