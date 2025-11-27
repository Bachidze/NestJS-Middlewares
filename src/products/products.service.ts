import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  products = [
    {id:1,title:"Iphone 15",price:4000,quantity:1},
    {id:2,title:"Samsung",price:4500,quantity:15},
    {id:3,title:"NOKIA",price:2500,quantity:10},
  ]
  create(createProductDto: CreateProductDto) {
    return 'This action adds a new product';
  }

  findAll() {
    return this.products
  }

  findOne(id: number) {
    const findUser = this.products.find(el => el.id === id)
    if(!findUser) throw new NotFoundException("not found")
    return findUser
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
