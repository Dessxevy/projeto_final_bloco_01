import { Produto } from "../model/Produto";

export interface ProdutoRepository {
   
    cadastrarProduto(produto: Produto):void;
    listarProdutos(): void;
    atualizarProduto(produto: Produto): void;
    removerProduto(id: number): void;
    buscarId(id: number): void;
}