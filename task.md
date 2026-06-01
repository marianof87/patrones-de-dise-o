# Tareas de Implementación - Problema 2: Procesador de Documentos Rebelde

- [x] Definir e implementar interfaces segregadas (`Openable`, `Editable`, `Savable`).
- [x] Crear clase `WordDocument` que implementa todas las interfaces.
- [x] Crear clase `PDFDocument` que implementa solo `Openable`.
- [x] Implementar procesadores tipados en `document-processors.ts`.
- [x] Añadir script de demostración `src/docprocess/index.ts`.
- [x] Verificar correcto funcionamiento ejecutando la demo.
## Detalle de la solución (punto 2)

- **Interfaces segregadas** (`Openable`, `Editable`, `Savable`) fueron creadas en `src/docprocess/interfaces/` para que cada cliente dependa solo de los métodos que necesita (**ISP**).
- **WordDocument** implementa todas las interfaces, permitiendo abrir, editar y guardar.
- **PDFDocument** implementa solo `Openable`, evitando lanzar excepciones al intentar editar o guardar (**LSP**).
- **Procesadores tipados** en `document-processors.ts` usan tipos compuestos (`Openable & Editable & Savable`) para asegurar que solo los documentos que cumplen con los contratos sean procesados.
- **Script de demostración** `src/docprocess/index.ts` muestra el flujo correcto: el documento Word se abre, edita y guarda; el PDF solo se abre.
- La demo se ejecutó con `npx ts-node src/docprocess/index.ts` y la salida confirma que no hay errores en tiempo de ejecución.

Esta estructura garantiza extensibilidad y seguridad de tipos, cumpliendo con LSP y ISP.
