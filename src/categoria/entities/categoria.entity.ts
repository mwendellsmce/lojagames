import { Transform, TransformFnParams } from "class-transformer";
import { IsNotEmpty, Length } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";

@Entity({name: "tb_categorias"})
export class Categoria {

    @PrimaryGeneratedColumn()
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({message:"O tipo da categoria é obrigatório!"})
    @Length(3, 100, {message: "O tipo deve ter entre 3 e 100 Caracteres!"})
    @Column({length: 100, nullable: false})
    tipo: string;

    @OneToMany(() => Produto, (produto) => produto.categoria)
    produto: Produto[];
}
