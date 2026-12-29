import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './products.component.html',
})
export class ProductsComponent implements OnInit {
  private readonly productService = inject(ProductService);

  products: Product[] = [];
  keyword = '';
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadProducts();
  }

  get filteredProducts(): Product[] {
    const k = this.keyword.trim().toLowerCase();
    return this.products.filter((p) => p.name.toLowerCase().includes(k));
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';
    this.productService
      .getAll()
      .pipe(finalize(() => (this.loading = false))) // succès ou erreur
      .subscribe({
        next: (data) => (this.products = data),
        error: () =>
          (this.errorMessage =
            'Impossible de charger les produits. Vérifiez que le backend tourne sur le port 8083 et autorise http://localhost:4200 (CORS).'),
      });
  }

  deleteProduct(product: Product): void {
    if (!confirm(`Supprimer « ${product.name} » ?`)) return;
    this.errorMessage = '';
    this.productService.delete(product.id!).subscribe({
      next: () => (this.products = this.products.filter((p) => p.id !== product.id)),
      error: () => (this.errorMessage = 'La suppression a échoué.'),
    });
  }
}
