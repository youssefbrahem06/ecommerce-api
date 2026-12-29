import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Clavier mécanique' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Clavier AZERTY rétroéclairé' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 149.9, minimum: 0 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 25, minimum: 0, type: 'integer' })
  @IsInt()
  @Min(0)
  stock: number;

  @ApiProperty({ example: 'Informatique' })
  @IsString()
  @IsNotEmpty()
  category: string;
}
