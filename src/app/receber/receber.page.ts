import { Component, OnInit } from '@angular/core';

interface Receber {
  cliente: string;
  vencimento: string;
  pagamento: string;
  valor: number;
}

@Component({
  selector: 'app-receber',
  templateUrl: './receber.page.html',
  styleUrls: ['./receber.page.scss'],
  standalone: false
})
export class ReceberPage implements OnInit {

  receber: Receber = {
    cliente: '',
    vencimento: '',
    pagamento: '',
    valor: 0
  };

  listaRecebimentos: Receber[] = [];

  constructor() {}

  ngOnInit() {}

  cadastrar() {
    const cliente = this.receber.cliente.trim();
    const vencimento = this.receber.vencimento;
    const pagamento = this.receber.pagamento;
    const valor = this.receber.valor;

    if (!cliente || !vencimento || !pagamento || !valor) {
      return;
    }

    this.listaRecebimentos.unshift({
      cliente,
      vencimento,
      pagamento,
      valor
    });

    this.limparFormulario();
  }

  excluir(index: number) {
    this.listaRecebimentos.splice(index, 1);
  }

  limparFormulario() {
    this.receber = {
      cliente: '',
      vencimento: '',
      pagamento: '',
      valor: 0
    };
  }
}