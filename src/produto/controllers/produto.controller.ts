import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseFloatPipe, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ProdutoService } from "../services/produto.service";
import { Produto } from "../entities/produto.entity";

@Controller("/produtos")
export class ProdutoController {
    constructor(private readonly produtoService: ProdutoService) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Produto[]> {
        return this.produtoService.findAll();
    }

    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id', ParseIntPipe) id: number): Promise<Produto> {
        return this.produtoService.findById(id);
    }

    @Get('/nome/:nome')
    @HttpCode(HttpStatus.OK)
    findByNome(@Param('nome') nome: string): Promise<Produto[]> {
        return this.produtoService.findByNome(nome);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.create(produto);
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.update(produto);
    }

    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.produtoService.delete(id);
    }

    // extra Trazer todos os produtos com preço maior que um valor
    @Get('/preco_maior/:preco')
    @HttpCode(HttpStatus.OK)
    findByPrecoMaior(@Param('preco', ParseFloatPipe) preco: number): Promise<Produto[]> {
        return this.produtoService.findByPrecoMaior(preco);
    }

    // extra Trazer todos os produtos com preço menor que um valor
    @Get('/preco_menor/:preco')
    @HttpCode(HttpStatus.OK)
    findByPrecoMenor(@Param('preco', ParseFloatPipe) preco: number): Promise<Produto[]> {
        return this.produtoService.findByPrecoMenor(preco);
    }
}