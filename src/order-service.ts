import { Order } from "./order";
import { ShippingMethod } from "./shipping/shipping-method";
import { PaymentMethod } from "./payment/payment-method";
import { NotificationService } from "./notification/notification-service";

export class OrderService {
    constructor(private readonly notificationService: NotificationService) {}

    processOrder(
        order: Order,
        shippingMethod: ShippingMethod,
        paymentMethod: PaymentMethod
    ): void {
        // 1. Calcular envío
        const shippingCost = shippingMethod.calculateCost(order);
        console.log(`Calculando envío para ${shippingMethod.name}: $${shippingCost}`);

        // 2. Procesar Pago
        const totalAmountWithShipping = order.totalAmount + shippingCost;
        paymentMethod.processPayment(totalAmountWithShipping);

        // 3. Enviar Notificación
        this.notificationService.sendNotification(
            order,
            `Su pedido ${order.id} ha sido procesado.`
        );
    }
}
