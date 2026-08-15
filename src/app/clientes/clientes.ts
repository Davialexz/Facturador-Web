import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

export interface Cliente {
  clienteId?: number; // Opcional al crear, pero lo devuelve la base de datos
  cedula: string;
  nombres: string;
  apellidos: string;
  telefono: string;
  direccion: string;
  email: string;
  esConsumidorFinal: boolean;
}

interface RespuestaApi {
  value?: Cliente[];
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private http = inject(HttpClient);
  private urlbase = 'http://facturacion-api.runasp.net/api/Clientes';

  obtenertodoslosClientes(): Observable<Cliente[]> {
    return this.http
      .get<Cliente[] | RespuestaApi>(this.urlbase)
      .pipe(
        map((respuesta: any) => {
          if (Array.isArray(respuesta)) {
            return respuesta;
          }
          return respuesta.value || [];
        })
      );
  }

  crearCliente(cliente: Cliente): Observable<any> {
    return this.http.post(this.urlbase, cliente);
  }

  actualizarCliente(clienteId: number, cliente: Cliente): Observable<any> {
    return this.http.put(`${this.urlbase}/${clienteId}`, cliente);
  }

  eliminarCliente(clienteId: number): Observable<any> {
    return this.http.delete(`${this.urlbase}/${clienteId}`);
  }
}