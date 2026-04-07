import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
    standalone: false
})
export class MenuPage implements OnInit {

  cadastroCF(){
    this.router.navigate(['/cadastro'])
  }

  contasR(){
    this.router.navigate(['/receber'])
  }

  contasP(){
    this.router.navigate(['/pagar'])
  }

  sair(){
    localStorage.clear();
    this.router.navigate(['/login'])
  }

  constructor(private router: Router) { }

  ngOnInit() {
  }

}
