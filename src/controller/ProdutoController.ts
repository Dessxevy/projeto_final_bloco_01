import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos = new Array<Produto>();

    cadastrarProduto(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log("Produto cadastrado com sucesso!");
    }

    listarProdutos(): void {
        for (let produto of this.listaProdutos) {
            produto.visualizar();
        }
    }

    atualizarProduto(produto: Produto): void {
        let cont: number = 0;
        for (let indice of this.listaProdutos) {
            if (indice.id == produto.id) {
                this.listaProdutos[cont] = produto;
                console.log("Produto atualizado com sucesso!");
                return;
            }
            cont++;
        }
        console.log("\nProduto não encontrado!");

    }

    buscarId(id: number): Produto | undefined {
        for (let produto of this.listaProdutos) {
            if (produto.id === id) {
                return produto;
            }
        }
        return undefined;
    }

    removerProduto(id: number): void {
        try {
            let cont: number = 0;
            let encontrado: boolean = false;

            for (let produto of this.listaProdutos) {
                if (produto.id == id) {
                    this.listaProdutos.splice(cont, 1);
                    console.log("Produto removido com sucesso!");
                    encontrado = true;
                    break;
                }
                cont++;
            }

            if (encontrado == false) {
                throw new Error("Produto não encontrado");
            }

        } catch (error: any) {
            console.log(error.message);
        }

    }

}