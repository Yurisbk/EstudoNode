import { Product } from '../models/product.model';

/**
 * Banco de dados in-memory simples para exemplo.
 * Em produção, substitua por uma implementação que use um banco real (SQL/NoSQL) ou EF Core/Persistance Layer.
 */
export const db: { products: Product[] } = {
  products: [
    { id: '1', name: 'Example product', price: 9.99 }
  ]
};
