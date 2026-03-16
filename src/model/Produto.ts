export abstract class Produto {

    private _nome: string;
    private _id: number;
    private _preco: number;
    private _categoria: string;
    private static contador: number = 0


    constructor(nome: string, id: number, preco: number, categoria: string) {
        this._nome = nome;
        this._id = id;
        this._preco = preco;
        this._categoria = categoria;

    }

    public get nome() {
        return this._nome;
    }
    public set nome(nome: string) {
        this._nome = nome;
    }

    public get id() {
        return this._id;
    }
    public set id(id: number) {
        this._id = id;
    }

    public get preco() {
        return this._preco;
    }
    public set preco(preco: number) {
        this._preco = preco;
    }

    public get categoria() {
        return this._categoria;
    }
    public set categoria(categoria: string) {
        this._categoria = categoria;
    }

    public static gerarID(): number {
        this.contador++
        return this.contador;
    }

    public visualizar(): void {
        console.log("\nInformações dos Produtos Cadastrados: ");
        console.log(`Nome: ${this._nome}`);
        console.log(`Id: ${this._id}`);
        console.log(`Preço: R$${this._preco.toFixed(2)}`);
    }
}