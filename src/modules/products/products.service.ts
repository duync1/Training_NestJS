import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private productRepository: Repository<Product>,
  ) {}
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const newProduct: Product = {
      id: Date.now(),
      ...createProductDto,
    };
    await this.productRepository.save(newProduct);
    return newProduct;
  }

  findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  async findOne(id: number): Promise<Product | null> {
    const product = await this.productRepository.findOneBy({ id });
    if (!product) {
      return null;
    }
    return product;
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product | null> {
    const currentProduct = await this.productRepository.findOneBy({ id });
    if (!currentProduct) {
      return null;
    }
    const updatedProduct = {
      ...currentProduct,
      ...updateProductDto,
    };
    return this.productRepository.save(updatedProduct);
  }

  async remove(id: number): Promise<void | null> {
    const productToRemove = await this.productRepository.findOneBy({ id });
    if (!productToRemove) {
      return null;
    }
    await this.productRepository.delete(id);
  }
}
