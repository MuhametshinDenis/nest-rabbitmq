import { Controller, Get, Inject } from '@nestjs/common';
import { OrderServiceService } from './order-service.service';
import { ClientProxy, MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class OrderServiceController {
  constructor(
    private readonly orderServiceService: OrderServiceService,

    @Inject('PAYMENT_CLIENT')
    private readonly paymentClient: ClientProxy,

    @Inject('NOTIFICATION_CLIENT')
    private readonly notificationClient: ClientProxy,
  ) {}

  @Get()
  getHello(): string {
    return this.orderServiceService.getHello();
  }

  @MessagePattern('order-created')
  public handleOrderCreated(@Payload() order: any) {
    console.log('[Order-Service]: Received new order: ', order);
    this.paymentClient.emit('process-payment', order);
    this.notificationClient.emit('order-created', order);
  }
}
