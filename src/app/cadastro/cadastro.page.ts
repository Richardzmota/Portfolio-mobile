import { Component, OnInit } from '@angular/core';

interface Cadastro {
  nome: string;
  tipo: string;
  endereco: string;
}

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: false
})
export class CadastroPage implements OnInit {

  cadastro: Cadastro = {
    nome: '',
    tipo: '',
    endereco: ''
  };

  
  listaCadastros: Cadastro[] = [];

  constructor() { }

  ngOnInit() {}

  cadastrar() {
    const nome = this.cadastro.nome.trim();
    const tipo = this.cadastro.tipo.trim().toUpperCase();
    const endereco = this.cadastro.endereco.trim();

    if (!nome || !tipo || !endereco) {
      return;
    }

    this.listaCadastros.unshift({ nome, tipo, endereco });

    this.limparFormulario();
  }

  excluir(index: number) {
    this.listaCadastros.splice(index, 1);
  }

  limparFormulario() {
    this.cadastro = {
      nome: '',
      tipo: '',
      endereco: ''
    };
  }
}