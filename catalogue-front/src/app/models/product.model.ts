export interface Product {
  id?: number; // absent tant que le backend ne l'a pas généré
  name: string;
  description: string;
  price: number;
  quantity: number;
}
