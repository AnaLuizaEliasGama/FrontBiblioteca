import { Component, OnInit } from '@angular/core';

import { FormaPagamentoService } from '../forma-pagamento.service';
import { FormaPagamento } from '../FormaPagamento.model';

@Component({
  selector: 'app-forma-pagamento-read',
  templateUrl: './forma-pagamento-read.component.html',
  styleUrls: ['./forma-pagamento-read.component.css']
})
export class FormaPagamentoReadComponent implements OnInit {

  pagamentos!: FormaPagamento[];
  displayedColumns = [
    'id',
    'descricao',
    'tipo',
    'ativo',
    'action'
  ];

  constructor(private pagamentoService: FormaPagamentoService) {}

  ngOnInit(): void {
    this.carregarPagamentos();
  }

  carregarPagamentos(): void {
    this.pagamentoService.read().subscribe({
      next: (pagamentos: FormaPagamento[]) => {
        this.pagamentos = pagamentos;
        console.log(pagamentos);
      },
      error: (e: any) => {
        this.pagamentoService.showMessage('Erro ao carregar formas de pagamento!');
        console.error(e);
      }
    });
  }

  deletePagamento(id: number): void {
    if (id && confirm('Tem certeza que deseja excluir esta forma de pagamento?')) {
      this.pagamentoService.delete(id).subscribe({
        next: () => {
          this.pagamentoService.showMessage('Forma de pagamento excluída com sucesso!');
          this.carregarPagamentos();
        },
        error: (e: any) => {
          this.pagamentoService.showMessage('Erro ao excluir forma de pagamento!');
          console.error(e);
        }
      });
    }
  }

}