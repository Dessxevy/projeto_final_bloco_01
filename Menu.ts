import teclado = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { ProtetorSolar } from "./src/model/ProtetorSolar";
import { HidratanteFacial } from "./src/model/HidratanteFacial";

export function main() {

    const produtos: Produto[] = [];
    let opcao: number;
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
                console.log("\nCadastrar Produto: \n");

                const tipo = teclado.questionInt("Digite 1 para Protetor Solar ou 2 para Hidratante: ");
                const nome = teclado.question("Nome do Produto: ");
                const id = teclado.questionInt("ID do Produto: ");
                const preco = teclado.questionFloat("Preço do Produto: ");

                if (tipo === 1) {
                    const fps = teclado.questionInt("FPS do Produto: ");
                    const protetor = new ProtetorSolar(nome, id, preco, "Protetor Solar", fps);
                    produtos.push(protetor);
                    console.log("Protetor Solar cadastrado!");
                } else if (tipo === 2) {
                    const tipoPele = teclado.question("Tipo de Pele do Produto: ");
                    const hidratante = new HidratanteFacial(nome, id, preco, "Hidratante Facial", tipoPele)
                    produtos.push(hidratante);
                    console.log("Hidratante Facial cadastrado!");
                } else {
                    console.log("Opção inválida!");
                }
                break;
            case 2:
                console.log("\nListar Produtos: ");
                break;

            case 3:
                console.log("\nBuscar Produto por ID: ");
                break;
            case 4:
                console.log("\nAtualizar Produto: ");
                break;

            case 5:
                console.log("\nRemover Produto: ");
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