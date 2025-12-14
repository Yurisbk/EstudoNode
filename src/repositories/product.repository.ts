import { v4 as uuidv4 } from 'uuid';
import { Product } from '../models/product.model';
import { CreateProductDto, UpdateProductDto } from '../dto/product.dto';
import { db } from '../db/inMemoryDb';

/**
 * Repository: responsável pelo acesso aos dados.
 * Em .NET seria onde você colocaria interações com `DbContext` ou repositórios EF.
 * Aqui usamos um banco in-memory simples (array) para demonstrar a separação de responsabilidades.
 */
class ProductRepository {
  static async getAll(): Promise<Product[]> {
    return db.products;
  }

  static async getById(id: string): Promise<Product | undefined> {
    return db.products.find(p => p.id === id);
  }

  static async create(dto: CreateProductDto): Promise<Product> {
    const newProduct: Product = {
      id: uuidv4(),
      name: dto.name,
      price: dto.price
    };
    db.products.push(newProduct);
    return newProduct;
  }

  static async update(id: string, dto: UpdateProductDto): Promise<Product | undefined> {
    const idx = db.products.findIndex(p => p.id === id);
    if (idx === -1) return undefined;
    const updated = { ...db.products[idx], ...dto };
    db.products[idx] = updated;
    return updated;
  }

  static async remove(id: string): Promise<boolean> {
    const idx = db.products.findIndex(p => p.id === id);
    if (idx === -1) return false;
    db.products.splice(idx, 1);
    return true;
  }
}

export default ProductRepository;
