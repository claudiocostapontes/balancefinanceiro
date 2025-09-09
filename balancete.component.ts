import { Component, OnInit } from '@angular/core';
import { LancamentoService } from './lancamento.service';

@Component({
  selector: 'app-balancete',
  templateUrl: './balancete.component.html',
  styleUrls: ['./balancete.component.css']
})
export class BalanceteComponent implements OnInit {
  lancamentos: any[] = [];

  constructor(private lancamentoService: LancamentoService) { }

  ngOnInit() {
    this.carregarLancamentos();
  }

  carregarLancamentos() {
    this.lancamentoService.getLancamentos().subscribe(data => {
      this.lancamentos = data;
    });
  }
}