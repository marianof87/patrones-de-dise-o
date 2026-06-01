# Refactorización del Sistema de Procesamiento de Pedidos (SRP y OCP)

---

## 🔍 El Problema Original (Código Acoplado)

Originalmente, la clase `OrderService` tenía múltiples responsabilidades:

- Calcular el coste de envío según el método seleccionado.
- Procesar el pago dependiendo del método (PayPal, Tarjeta de Crédito).
- Enviar notificaciones por correo electrónico.

Este diseño violaba **SRP** porque cualquier cambio en la forma de cobrar, notificar o calcular envíos obligaba a modificar `OrderService`.
También violaba **OCP** porque si queríamos introducir un nuevo método de envío (como "Entrega con Drones") o un nuevo canal de pago, debíamos abrir la clase original e inyectar más bloques condicionales `if-else`.

---

## 🛠️ La Solución Aplicada (Principios SOLID)

Para solucionar el acoplamiento y facilitar el crecimiento del sistema, se separaron las responsabilidades a través de **interfaces** e **inyección de dependencias**, implementando el patrón **Strategy**:

1. **SRP (Responsabilidad Única)**:
   - **`Order`**: Representa únicamente los datos de la orden.
   - **`ShippingMethod`**: Responsable exclusivo de calcular los costes de envío.
   - **`PaymentMethod`**: Responsable exclusivo de procesar la transacción financiera.
   - **`NotificationService`**: Responsable de interactuar con los canales de notificación.
   - **`OrderService`**: Actúa únicamente como coordinador del flujo de la orden.

2. **OCP (Abierto/Cerrado)**:
   - Creamos interfaces para los componentes variables (`ShippingMethod`, `PaymentMethod`, `NotificationService`).
   - Para agregar un método de envío o de pago, creamos una nueva clase que implementa su respectiva interfaz.
   - **Demostración de OCP**: Se creó una clase `DroneShipping` (Entrega con Drones) desde cero. Se integró al flujo de pedidos sin necesidad de modificar el código existente en `OrderService`.

---

## 📁 Estructura del Proyecto

El código fuente se encuentra en la carpeta `src/`:

```text
src/
├── order.ts                    # Clase Order con los datos de la orden
├── order-service.ts            # Servicio coordinador refactorizado (Inyección de Dependencias)
├── index.ts                    # Script de demostración con múltiples casos de uso
├── notification/
│   └── notification-service.ts # Interfaz NotificationService e implementaciones (Email)
├── payment/
│   ├── payment-method.ts       # Interfaz PaymentMethod
│   ├── paypal-payment.ts       # Implementación para pagos con PayPal
│   └── credit-card-payment.ts  # Implementación para pagos con Tarjeta de Crédito
└── shipping/
    ├── shipping-method.ts      # Interfaz ShippingMethod
    ├── standard-shipping.ts    # Implementación de envío estándar ($10)
    ├── express-shipping.ts     # Implementación de envío express ($25)
    └── drone-shipping.ts       # Nueva implementación de envío con drones ($50)
```

---

## 💻 Instrucciones para Ejecutar la Demo

### Requisitos Previos

Asegúrate de tener instalado [Node.js](https://nodejs.org/).

### Pasos para Ejecutar

1. **Instalar dependencias**: Instala las dependencias de desarrollo (`typescript` y `ts-node`) requeridas para ejecutar código TypeScript en Node:

   ```bash
   npm install
   ```

2. **Ejecutar la demostración**:
   ```bash
   npx ts-node src/index.ts
   ```

### Salida Esperada en la Consola

Al ejecutar el comando, se procesarán tres órdenes utilizando distintas combinaciones de envío y pago para demostrar el funcionamiento y la facilidad de extensión:

```text
--- Caso 1: Envío Estándar + Pago con PayPal ---
Calculando envío para standard: $10
Procesando pago de $110 vía PayPal...
Email enviado: Su pedido ORD-001 ha sido procesado.

--- Caso 2: Envío Express + Pago con Tarjeta de Crédito ---
Calculando envío para express: $25
Cargando $275 a la tarjeta de crédito...
Email enviado: Su pedido ORD-002 ha sido procesado.

--- Caso 3 (Extensibilidad OCP): Envío con Drones + Pago con PayPal ---
Calculando envío para drones: $50
Procesando pago de $550 vía PayPal...
Email enviado: Su pedido ORD-003 ha sido procesado.
```
