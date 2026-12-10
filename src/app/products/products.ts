import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products: any;

  ngOnInit(): void {
    this.products = [
      { id: 1, name: 'Ordinateur Portable', price: 1300, selected: true },
      { id: 2, name: 'Imprimante Multifonction', price: 300, selected: false },
      { id: 3, name: 'Smartphone 5G', price: 800, selected: true },
    ];
  }

  handleDelete(p: any) {
    const conf = confirm('Êtes-vous sûr de vouloir supprimer le produit ' + p.name + ' ?');
    if (conf) {
      this.products = this.products.filter((x: any) => x.id !== p.id);
    }
  }
}
