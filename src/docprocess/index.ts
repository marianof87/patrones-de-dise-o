import { WordDocument } from "./word-document";
import { PDFDocument } from "./pdf-document";
import { openDocumentProcessor, editAndSaveDocumentProcessor } from "./document-processors";

// Documento Word (editable y guardable)
const wordDoc = new WordDocument();

console.log("--- Procesando documento Word (abrir, editar, guardar) ---");
editAndSaveDocumentProcessor(wordDoc);

// Documento PDF (solo abrir)
const pdfDoc = new PDFDocument();

console.log("\n--- Procesando documento PDF (solo abrir) ---");
openDocumentProcessor(pdfDoc);

// Intentar enviar PDF a editAndSaveDocumentProcessor provocaría error de compilación, demostrando LSP/ISP.
