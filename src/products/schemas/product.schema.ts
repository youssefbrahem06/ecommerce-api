import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true, versionKey: false })
export class Product {
  @ApiProperty({ type: String, example: '665f1c2e8b3e4a0012a4c002' })
  _id: string;

  @ApiProperty({ example: 'Clavier mécanique' })
  @Prop({ required: true })
  name: string;

  @ApiProperty({ example: 'Clavier AZERTY rétroéclairé' })
  @Prop({ required: true })
  description: string;

  @ApiProperty({ example: 149.9 })
  @Prop({ required: true, min: 0 })
  price: number;

  @ApiProperty({ example: 25 })
  @Prop({ required: true, min: 0 })
  stock: number;

  @ApiProperty({ example: 'Informatique' })
  @Prop({ required: true })
  category: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
