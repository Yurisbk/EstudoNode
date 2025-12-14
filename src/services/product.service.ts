import ProductRepository from '../repositories/product.repository';
import { CreateProductDto, UpdateProductDto } from '../dto/product.dto';
import { Product } from '../models/product.model';

/**
 * Service: lógica de negócio. Em .NET seria a camada de Services (ou Business Layer).
 */
class ProductService {
  static async getAll(): Promise<Product[]> {
    return ProductRepository.getAll();
  }

  static async getById(id: string): Promise<Product | undefined> {
    return ProductRepository.getById(id);
  }

  static async create(dto: CreateProductDto): Promise<Product> {
    const product = await ProductRepository.create(dto);
    return product;
  }

  static async update(id: string, dto: UpdateProductDto): Promise<Product | undefined> {
    return ProductRepository.update(id, dto);
  }

  static async remove(id: string): Promise<boolean> {
    return ProductRepository.remove(id);
  }
}

export default ProductService;
