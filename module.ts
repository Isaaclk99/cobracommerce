import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { PaymentService } from './payment.service';

@Module({
  imports: [],
  controllers: [PaymentsController],
  providers: [PaymentService],
})
export class AppModule {}
