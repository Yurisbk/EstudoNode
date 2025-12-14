import { Request, Response } from 'express';
import ProductService from '../services/product.service';
import { CreateProductDto, UpdateProductDto } from '../dto/product.dto';

/**
 * Controller: responsável por receber a requisição HTTP e retornar a resposta.
 * Analogia .NET: equivale a um Controller em ASP.NET Core (ex: ProductsController).
 */
class ProductController {
  static async getAll(req: Request, res: Response) {
    const products = await ProductService.getAll();
    return res.json(products);
  }

  static async getById(req: Request, res: Response) {
    const id = req.params.id;
    const product = await ProductService.getById(id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    return res.json(product);
  }

  static async create(req: Request, res: Response) {
    const dto: CreateProductDto = req.body;
    const created = await ProductService.create(dto);
    return res.status(201).json(created);
  }

  static async update(req: Request, res: Response) {
    const id = req.params.id;
    const dto: UpdateProductDto = req.body;
    const updated = await ProductService.update(id, dto);
    if (!updated) return res.status(404).json({ message: 'Not found' });
    return res.json(updated);
  }

  static async remove(req: Request, res: Response) {
    const id = req.params.id;
    const removed = await ProductService.remove(id);
    if (!removed) return res.status(404).json({ message: 'Not found' });
    return res.status(204).send();
  }
}

export default ProductController;
