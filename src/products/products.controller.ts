import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { IsObjectIdPipe } from '@nestjs/mongoose';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductsService } from './products.service.js';
import { Product } from './schemas/product.schema.js';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un produit' })
  @ApiCreatedResponse({ description: 'Produit créé', type: Product })
  @ApiBadRequestResponse({ description: 'Données invalides' })
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les produits' })
  @ApiOkResponse({ description: 'Liste des produits', type: [Product] })
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consulter un produit' })
  @ApiOkResponse({ description: 'Produit trouvé', type: Product })
  @ApiBadRequestResponse({ description: 'Identifiant invalide' })
  @ApiNotFoundResponse({ description: 'Produit introuvable' })
  findOne(@Param('id', IsObjectIdPipe) id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier un ou plusieurs champs d’un produit' })
  @ApiOkResponse({ description: 'Produit modifié', type: Product })
  @ApiBadRequestResponse({ description: 'Données ou identifiant invalides' })
  @ApiNotFoundResponse({ description: 'Produit introuvable' })
  update(
    @Param('id', IsObjectIdPipe) id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Supprimer un produit' })
  @ApiNoContentResponse({ description: 'Produit supprimé' })
  @ApiBadRequestResponse({ description: 'Identifiant invalide' })
  @ApiNotFoundResponse({ description: 'Produit introuvable' })
  remove(@Param('id', IsObjectIdPipe) id: string) {
    return this.productsService.remove(id);
  }
}
