import { Controller, Post, Body } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly payments: PaymentService) {}

  @Post('session')
  async createSession(@Body() body: { method: 'KBZPAY'|'WAVE'|'STRIPE'|'PAYPAL', amount: number }) {
    const res = await this.payments.createPaymentSession(body.method, body.amount);
    return res;
  }
}
