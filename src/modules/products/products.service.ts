import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { randomInt } from 'crypto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private productRepository: Repository<Product>,
  ) {}
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const newProduct: Product = this.productRepository.create({
      id: randomInt(1, 1000000),
      ...createProductDto,
    });
    await this.productRepository.save(newProduct);
    return newProduct;
  }

  async findAll(query?: PaginationQueryDto): Promise<{
    items: Product[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const page = query?.page || 1;
    const limit = query?.limit || 10;
    const search = query?.search || '';
    const sortPrice = query?.sortPrice || 'DESC';

    const queryBuilder = this.productRepository.createQueryBuilder('product');

    // Add search filter if provided
    if (search) {
      queryBuilder.where('product.name LIKE :search', {
        search: `%${search}%`,
      });
    }

    // Add sorting by price
    queryBuilder.orderBy('product.price', sortPrice);

    const [items, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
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
