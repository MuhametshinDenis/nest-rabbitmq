import { Controller, Get } from '@nestjs/common';
import { NotificationServiceService } from './notification-service.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationServiceController {
  constructor(
    private readonly notificationServiceService: NotificationServiceService,
  ) {}

  @Get()
  getHello(): string {
    return this.notificationServiceService.getHello();
  }

  @MessagePattern('order-created')
  public sendOrderCreatedEmail(@Payload() order: any) {
    console.log('[Notification Service]: Send order created email: ', order);
  }

  @MessagePattern('payment-succeed')
  public sendPaymentSucceedEmail(@Payload() order: any) {
    console.log('[Notification Service]: Send payment succeed email: ', order);
  }
}
