/**
 * DTOs (Data Transfer Objects)
 * Em .NET: similar aos ViewModels ou DTOs que você recebe/envia via Controller.
 */
export interface CreateProductDto {
  name: string;
  price: number;
}

export interface UpdateProductDto {
  name?: string;
  price?: number;
}
