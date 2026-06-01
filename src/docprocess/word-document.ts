import { Openable } from "./interfaces/openable";
import { Editable } from "./interfaces/editable";
import { Savable } from "./interfaces/savable";

export class WordDocument implements Openable, Editable, Savable {
    constructor(public readonly name: string = "document.docx") {}

    open(): void {
        console.log(`Abriendo documento Word: ${this.name}`);
    }

    edit(): void {
        console.log(`Editando contenido del documento Word: ${this.name}`);
    }

    save(): void {
        console.log(`Guardando cambios del documento Word: ${this.name}`);
    }
}
