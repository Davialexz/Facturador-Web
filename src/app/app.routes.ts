import { Routes } from '@angular/router';
import { Listarproductos } from './productos/listarproductos/listarproductos';
import { Editarproductos } from './productos/editarproductos/editarproductos';
import { CrearProducto } from './productos/crear-producto/crear-producto';
import { Listarclientes } from './clientes/listarclientes/listarclientes';
import { Editarclientes } from './clientes/editarclientes/editarclientes';
import { CrearCliente } from './clientes/crear-cliente/crear-cliente';
import { PaginaNoEncontrada } from './pagina-no-encontrada/pagina-no-encontrada';

export const routes: Routes = [
  { path: '', redirectTo: 'listarProductos', pathMatch: 'full' },
  { path: 'listarProductos', component: Listarproductos },
  { path: 'editarProductos/:id', component: Editarproductos },
  { path: 'crearProducto', component: CrearProducto },
  { path: 'listarClientes', component: Listarclientes },
  { path: 'editarClientes/:id', component: Editarclientes },
  { path: 'crearCliente', component: CrearCliente },
  { path: 'paginaNoEncontrada', component: PaginaNoEncontrada },
  { path: '**', redirectTo: 'paginaNoEncontrada' }
];