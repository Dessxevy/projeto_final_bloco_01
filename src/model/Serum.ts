import { Produto } from "./Produto";

export class Serum extends Produto {

    private _ativo!: string;

    constructor(nome: string, id: number, preco: number, categoria: string, ativo: string) {
        super(nome, id, preco, categoria = "Serum");
        this.EscolherAtivo(ativo);
    }

    public get ativo() {
        return this._ativo;
    }
    public set ativo(ativo: string) {
        this._ativo = ativo;
    }

    public EscolherAtivo(tipoAtivo: string): void {
        if (tipoAtivo !== "Retinol" && tipoAtivo !== "Vitamina-C") {
            throw new Error("Digite um Ativo Válido: Retinol ou Vitamina-C!");
        }
        this._ativo = tipoAtivo;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Tipo de Ativo: ${this.ativo}`);
        console.log(`Categoria: ${this.categoria}`);
    }
}