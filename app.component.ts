import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  itens: any[] = [];
  item: any = {};

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.carregarItens();
  }

  carregarItens() {
    this.http.get<any[]>('http://localhost:8080/api/itens')
      .subscribe(dados => this.itens = dados);
  }

  salvarItem() {
    if (this.item.id) {
      this.http.put(`http://localhost:8080/api/itens/${this.item.id}`, this.item)
        .subscribe(() => this.carregarItens());
    } else {
      this.http.post('http://localhost:8080/api/itens', this.item)
        .subscribe(() => this.carregarItens());
    }
    this.item = {};
  }

  editarItem(item: any) {
    this.item = { ...item };
  }

  deletarItem(id: number) {
    this.http.delete(`http://localhost:8080/api/itens/${id}`)
      .subscribe(() => this.carregarItens());
  }
}