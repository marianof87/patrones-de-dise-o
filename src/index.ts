import { Order } from "./order";
import { OrderService } from "./order-service";
import { EmailNotificationService } from "./notification/notification-service";

// Envío
import { StandardShipping } from "./shipping/standard-shipping";
import { ExpressShipping } from "./shipping/express-shipping";
import { DroneShipping } from "./shipping/drone-shipping"; // Demostración de OCP

// Pagos
import { PayPalPayment } from "./payment/paypal-payment";
import { CreditCardPayment } from "./payment/credit-card-payment";

// 1. Instanciar servicios base
const emailNotifier = new EmailNotificationService();
const orderService = new OrderService(emailNotifier);

console.log("--- Caso 1: Envío Estándar + Pago con PayPal ---");
const order1 = new Order("ORD-001", 100);
const standardShipping = new StandardShipping();
const paypalPayment = new PayPalPayment();

orderService.processOrder(order1, standardShipping, paypalPayment);

console.log("\n--- Caso 2: Envío Express + Pago con Tarjeta de Crédito ---");
const order2 = new Order("ORD-002", 250);
const expressShipping = new ExpressShipping();
const creditCardPayment = new CreditCardPayment();

orderService.processOrder(order2, expressShipping, creditCardPayment);

console.log("\n--- Caso 3 (Extensibilidad OCP): Envío con Drones + Pago con PayPal ---");
const order3 = new Order("ORD-003", 500);
const droneShipping = new DroneShipping(); // Añadido sin modificar clases existentes

orderService.processOrder(order3, droneShipping, paypalPayment);
