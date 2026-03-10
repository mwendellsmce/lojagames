import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, ILike, LessThan, MoreThan, Repository } from 'typeorm';
import { Produto } from '../entities/produto.entity';

@Injectable()
export class ProdutoService {
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>
    ) {}

    // 1. Método: Buscar todos
    async findAll(): Promise<Produto[]> {
        return await this.produtoRepository.find({
             relations: { categoria: true } 
        });
    }

    // 2. Método: Buscar por ID
    async findById(id: number): Promise<Produto> {
        const produto = await this.produtoRepository.findOne({
            where: { id },
             relations: { categoria: true } 
        });

        if (!produto)
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);

        return produto;
    }

    // 3. Método: Buscar por Nome 
    async findByNome(nome: string): Promise<Produto[]> {
        return await this.produtoRepository.find({
            where: { nome: ILike(`%${nome}%`) },
             relations: { categoria: true } 
        });
    }

    // 4. Método: Criar
    async create(produto: Produto): Promise<Produto> {
        return await this.produtoRepository.save(produto);
    }

    // 5. Método: Atualizar
    async update(produto: Produto): Promise<Produto> {
        let buscaProduto = await this.findById(produto.id);

        if (!buscaProduto || !produto.id)
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);

        return await this.produtoRepository.save(produto);
    }

    // 6. Método: Deletar
    async delete(id: number): Promise<DeleteResult> {
        let buscaProduto = await this.findById(id);

        if (!buscaProduto)
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);

        return await this.produtoRepository.delete(id);
    }

    // extra ordem crescente
    async findByPrecoMaior(preco: number): Promise<Produto[]> {
        return await this.produtoRepository.find({
            where: { preco: MoreThan(preco) },
            order: { preco: 'ASC' }, 
             relations: { categoria: true } 
        });
    }

    // extra ordem decrescente
    async findByPrecoMenor(preco: number): Promise<Produto[]> {
        return await this.produtoRepository.find({
            where: { preco: LessThan(preco) },
            order: { preco: 'DESC' }, 
             relations: { categoria: true } 
        });
    }
}