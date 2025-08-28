import { Injectable } from '@nestjs/common';

type Method = 'KBZPAY'|'WAVE'|'STRIPE'|'PAYPAL';

@Injectable()
export class PaymentService {
  async createPaymentSession(method: Method, amount: number) {
    switch (method) {
      case 'KBZPAY':
        return { url: 'https://mock.kbzpay.com/session/123?amount='+amount };
      case 'WAVE':
        return { url: 'https://mock.wavepay.com/session/456?amount='+amount };
      case 'STRIPE':
        return { clientSecret: 'pi_123_secret_mock' };
      case 'PAYPAL':
        return { approvalUrl: 'https://www.paypal.com/checkoutnow?token=mock' };
      default:
        throw new Error('Unsupported payment method');
    }
  }
}
