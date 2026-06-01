import { Openable } from "./interfaces/openable";

export class PDFDocument implements Openable {
    constructor(public readonly name: string = "document.pdf") {}

    open(): void {
        console.log(`Abriendo PDF protegido: ${this.name}`);
    }
}
