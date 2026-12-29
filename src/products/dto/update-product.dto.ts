import { PartialType } from '@nestjs/swagger';
import { CreateProductDto } from './create-product.dto.js';

// Reprend les règles de CreateProductDto en rendant chaque champ facultatif.
// skipNullProperties: false -> un champ peut être absent, mais pas null.
export class UpdateProductDto extends PartialType(CreateProductDto, {
  skipNullProperties: false,
}) {}
