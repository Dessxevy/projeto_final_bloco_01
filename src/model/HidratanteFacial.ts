import { Produto } from "./Produto";

export class HidratanteFacial extends Produto {

    private _pele!: string;

    constructor(nome: string, id: number, preco: number, categoria: string, pele: string) {
        super(nome, id, preco, categoria = "Hidratante Facial");
        this.DigitarPele(pele);
    }

    public get pele() {
        return this._pele;
    }
    public set pele(pele: string) {
        this._pele = pele;
    }

    public DigitarPele(tipoDePele: string): void {
        if (tipoDePele !== "Mista" && tipoDePele !== "Oleosa" && tipoDePele !== "Seca") {
           throw new Error("Digite um Tipo de Pele válido: Seca, Mista ou Olesa!");
        }
        this._pele = tipoDePele;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Tipo de Pele: ${this.pele}`);
        console.log(`Categoria: ${this.categoria}`);
    }
}