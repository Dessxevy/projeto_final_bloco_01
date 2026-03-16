import { Produto } from "./Produto";

export class ProtetorSolar extends Produto {

    private _fps: number;

    constructor(nome: string, id: number, preco: number, categoria: string, fps: number) {
        super(nome, id, preco, "Protetor Solar");
        this._fps = fps;
    }

    public get fps() {
        return this._fps;
    }
    public set fps(fps: number) {
        this._fps = fps;
    }

    public Digitarfps(novoFps: number): void {
        if (novoFps >= 15 && novoFps <= 80) {
            this._fps = novoFps;
        } else {
            console.log("FPS inválido. Digite um valor entre 15 e 80.");
        }
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`FPS: ${this.fps}`);
    }
}