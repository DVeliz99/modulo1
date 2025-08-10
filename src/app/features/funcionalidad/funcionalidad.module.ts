import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FuncionalidadRoutingModule } from './funcionalidad-routing.module';
import { ComponenteUnoComponent } from './componente-uno/componente-uno.component';
import { ComponenteDosComponent } from './componente-dos/componente-dos.component';

@NgModule({
  declarations: [ComponenteUnoComponent, ComponenteDosComponent],
  imports: [CommonModule, FuncionalidadRoutingModule]
})
export class FuncionalidadModule {}
