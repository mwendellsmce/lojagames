import { Transform, TransformFnParams } from "class-transformer";
import { IsNotEmpty, IsNumber, Length, Min } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn, ManyToOne } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({name: "tb_produtos"})
export class Produto {

    @PrimaryGeneratedColumn()
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({message:"O nome do jogo é obrigatório!"})
    @Length(3, 100, {message: "O nome deve ter entre 3 e 100 Caracteres!"})
    @Column({length: 100, nullable: false})
    nome: string;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({message:"A descrição é obrigatória!"})
    @Length(10, 1000, {message: "A descrição deve ter entre 10 e 1000 Caracteres!"})
    @Column({length: 1000, nullable: false})
    descricao: string;

    @Transform(({ value }: TransformFnParams) => typeof value === 'string' ? parseFloat(value) : value)
    @IsNotEmpty({message:"O preço é obrigatório!"})
    @IsNumber({maxDecimalPlaces: 2}, {message: "O preço deve ser um número com até 2 casas decimais"}) 
    @Min(0, { message: "O preço não pode ser negativo" })
    @Column({ type: "decimal", precision: 10, scale: 2, nullable: false })
    preco: number;

    @UpdateDateColumn()
    data: Date;

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
         onDelete: "CASCADE"
     })
     categoria: Categoria;
}
