import teclado = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { ProtetorSolar } from "./src/model/ProtetorSolar";
import { HidratanteFacial } from "./src/model/HidratanteFacial";
import { ProdutoController } from "./src/controller/ProdutoController";
import { Serum } from "./src/model/Serum";

export function main() {

    let produtos: ProdutoController = new ProdutoController();

    let opcao: number, preco: number;
    let nome: string, categoria: string;
    let continuar = true;

    do {

        console.log("*****************************************************");
        console.log("*               🌻 LOJA DO SKINCARE 🌻              *");
        console.log("*****************************************************");
        console.log("*           1 - Cadastrar Produto                   *");
        console.log("*           2 - Listar todos os Produtos            *");
        console.log("*           3 - Buscar Produto por ID               *");
        console.log("*           4 - Atualizar Produto                   *");
        console.log("*           5 - Remover Produto                     *");
        console.log("*           0 - Sair                                *");
        console.log("*****************************************************");

        console.log("\nEscolha uma Opção: ");
        opcao = teclado.questionInt("");

        switch (opcao) {
            case 1:
                const tipo = ['Protetor Solar', 'Hidratante Facial', 'Serum'];

                console.log("\nCadastrar Produto: \n");

                const escolha = teclado.keyInSelect(tipo, "Escolha o tipo do produto: ", { cancel: false });

                console.log("Digite o Nome do Produto: ");
                nome = teclado.question("");

                console.log("Digite o Preço do Produto (R$): ");
                preco = teclado.questionFloat("");

                const idGerado = Produto.gerarID();

                try {
                    if (escolha === 0) {
                        let fps = teclado.questionInt("Fator FPS: ");
                        const produto = new ProtetorSolar(nome, idGerado, preco, "Protetor Solar", fps);
                        produtos.cadastrarProduto(produto);

                    } else if (escolha === 1) {
                        const tipoPele = teclado.question("Tipo de pele (Seca, Mista ou Oleosa): ");
                        const produto = new HidratanteFacial(nome, idGerado, preco, "Hidratante Facial", tipoPele);
                        produtos.cadastrarProduto(produto);
                    } else if (escolha === 2) {
                        const tipoAtivo = teclado.question("Tipo de ativo (Retinol ou Vitamina-C): ");
                        const produto = new Serum(nome, idGerado, preco, "Serum", tipoAtivo);
                        produtos.cadastrarProduto(produto);
                    }
                    console.log(`\nProduto cadastrado com sucesso! ID Gerado: ${idGerado}\n`);
                } catch (erro: any) {
                    console.log("\nErro no cadastro: " + erro.message);
                }
                break;

            case 2:
                console.log("\nListar Produtos: ");

                produtos.listarProdutos();

                break;

            case 3:
                console.log("\nBuscar Produto por ID: ");
                let idBusca = teclado.questionInt("Digite o ID: ");
                produtos.buscarId(idBusca);
                break;
            case 4:
                console.log("\nAtualizar Produto: ");

                let idAtualizar = teclado.questionInt("Digite o ID do produto: ");
                const produtoAtualizar = produtos.buscarId(idAtualizar);

                if (produtoAtualizar) {
                    produtoAtualizar.nome = teclado.question("Digite o novo Nome: ");
                    produtoAtualizar.preco = teclado.questionFloat("Digite o novo Preço (R$): ");

                    if (produtoAtualizar instanceof ProtetorSolar) {
                        produtoAtualizar.fps = teclado.questionInt("Digite o novo FPS: ");
                    } else if (produtoAtualizar instanceof HidratanteFacial) {
                        let novaPele = teclado.question("Digite o novo Tipo de Pele (Seca, Mista ou Oleosa): ");
                        produtoAtualizar.DigitarPele (novaPele);
                    } else if (produtoAtualizar instanceof Serum) {
                        let novoAtivo = teclado.question("Digite o novo Tipo de Ativo (Retinol ou Vitamina-C): ");
                        produtoAtualizar.EscolherAtivo (novoAtivo);
                    }


                    console.log("Produto atualizado com sucesso!");
                } else {
                    console.log("\nProduto não encontrado!");
                }
                break;

            case 5:
                console.log("\nRemover Produto: ");

                produtos.removerProduto(teclado.questionInt("Digite o ID do produto a ser removido: "));
                break;
            case 0:
                continuar = false;
                break;
            default:
                console.log("Opção inválida!");
        }
        if (opcao !== 0) {
            continuar = teclado.keyInYNStrict("\nDeseja voltar para o menu?: ");
        }
    } while (continuar)
    console.log("Menu Encerrado!");
}

main();