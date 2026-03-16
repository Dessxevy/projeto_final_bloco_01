import { Produto } from "./Produto";

export class HidratanteFacial extends Produto {

    private _pele: string;

    constructor(nome: string, id: number, preco: number, categoria: string, pele: string) {
        super(nome, id, preco, "Hidratnte Facial");
        this._pele = pele;
    }

    public get pele() {
        return this._pele;
    }
    public set pele(pele: string) {
        this._pele = pele;
    }

    public DigitarPele(tipoDePele: string): void {
        if (this.pele !== "Mista" && this.pele !== "Oleosa" && this.pele !== "Seca") {
            console.log("Digite um Tipo de Pele válido: Seca, Mista ou Olesa!");
            return;
        }
        this._pele = tipoDePele;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Tipo de Pele: ${this.pele}`);
    }
}