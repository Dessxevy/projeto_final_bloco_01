//●	Desenvolva o Menu do seu projeto, utilizando:
//	Entrada e saída de dados.
//	Laços Condicionais.
//	Laços de Repetição.

import teclado = require("readline-sync");

export function main() {

    let opcao: number;
    let continuar = true;

    do {

        console.log("*****************************************************");
        console.log("*                 LOJA DO SKINCARE                  *");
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
                console.log("\nCadastrar Produto: ");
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