import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.component.html',
})
export class ProductFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  productId: number | null = null; // null = création, sinon modification
  saving = false;
  errorMessage = '';

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    description: ['', Validators.maxLength(255)],
    price: [0, [Validators.required, Validators.min(0.01)]],
    quantity: [0, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id === null) return;

    this.productId = Number(id);
    this.form.disable(); // pas de saisie avant l'arrivée des données
    this.productService.getById(this.productId).subscribe({
      next: (product) => {
        this.form.patchValue(product);
        this.form.enable();
      },
      error: () => (this.errorMessage = 'Produit introuvable ou backend indisponible.'),
    });
  }

  isInvalid(field: 'name' | 'description' | 'price' | 'quantity'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    const product = this.form.getRawValue();
    const request$ =
      this.productId === null
        ? this.productService.create(product)
        : this.productService.update(this.productId, product);

    request$.subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => {
        this.saving = false;
        this.errorMessage = "L'enregistrement a échoué.";
      },
    });
  }
}
