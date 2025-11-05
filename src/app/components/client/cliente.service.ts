import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Cliente } from './cliente.model';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  baseUrl = "http://localhost:8080/clientes"; 

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) { }

  showMessage(msg: string, isError: boolean = false): void {
    this.snackBar.open(msg, 'X', {
      duration: 3000,
      horizontalPosition: "right",
      verticalPosition: "top",
      panelClass: isError ? ['error-snackbar'] : ['success-snackbar']
    });
  }

  // --- MÉTODOS CRUD COMPLETOS (Corrigidos para resolver os novos erros) ---

  // 1. CREATE (Chamado em cliente-create.component.ts)
  create(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.baseUrl, cliente).pipe(
      catchError(e => this.handleError(e))
    );
  }

  // 2. READ ALL (Chamado em cliente-read.component.ts)
  read(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.baseUrl).pipe(
      catchError(e => this.handleError(e))
    );
  }

  // 3. READ BY ID (Chamado em cliente-update.component.ts)
  readById(id: number): Observable<Cliente> {
    const url = `${this.baseUrl}/${id}`;
    return this.http.get<Cliente>(url).pipe(
      catchError(e => this.handleError(e))
    );
  }
  
  // 4. UPDATE (Chamado em cliente-update.component.ts)
  update(cliente: Cliente): Observable<Cliente> {
    const url = `${this.baseUrl}/${cliente.id}`; 
    return this.http.put<Cliente>(url, cliente).pipe(
      catchError(e => this.handleError(e))
    );
  }

  // 5. DELETE (Chamado em cliente-read.component.ts)
  delete(id: number): Observable<void> {
    const url = `${this.baseUrl}/${id}`;
    return this.http.delete<void>(url).pipe(
      catchError(e => this.handleError(e))
    );
  }

  handleError(error: any): Observable<any> {
    let errorMessage = 'Ocorreu um erro desconhecido.';

    if (error instanceof HttpErrorResponse) {
      if (error.status === 409) {
        errorMessage = 'Conflito de Atualização! Este registro foi modificado por outro usuário. Por favor, recarregue a página e tente novamente.';
      } else if (error.status === 404) {
        errorMessage = 'Recurso não encontrado.';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Dados inválidos. Verifique os campos preenchidos.';
      } else {
        errorMessage = `Erro do Servidor (Status ${error.status}): ${error.error?.message || 'Verifique o console do backend.'}`;
      }
    }

    this.showMessage(errorMessage, true); 
    return throwError(() => new Error(errorMessage)); 
  }
}