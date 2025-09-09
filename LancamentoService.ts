import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LancamentoService {
  private apiUrl = 'http://localhost:8080/api/lancamentos';

  constructor(private http: HttpClient) { }

  getLancamentos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  criarLancamento(lancamento: any): Observable<any> {
    return this.http.post(this.apiUrl, lancamento);
  }
  
  // Métodos para atualizar e deletar
  atualizarLancamento(id: number, lancamento: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, lancamento);
  }
  
  deletarLancamento(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}