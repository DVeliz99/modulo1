import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {
  valorGlobal: string = "Hola desde servicio global";
}
