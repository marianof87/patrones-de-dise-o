import { Openable } from "./interfaces/openable";
import { Editable } from "./interfaces/editable";
import { Savable } from "./interfaces/savable";

/**
 * Procesador que solo requiere la capacidad de abrir el documento.
 * Acepta cualquier documento que implemente `Openable` (p.ej., PDF, Word, etc.).
 */
export function openDocumentProcessor(doc: Openable): void {
    doc.open();
}

/**
 * Procesador que requiere que el documento sea abierto, editable y guardable.
 * Sólo aceptará tipos que implementen **todas** esas interfaces, garantizando que
 * Liskov Substitution Principle se respeta en tiempo de compilación.
 */
export function editAndSaveDocumentProcessor(
    doc: Openable & Editable & Savable
): void {
    doc.open();
    doc.edit();
    doc.save();
}
