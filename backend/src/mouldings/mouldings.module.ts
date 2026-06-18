import { Module } from '@nestjs/common';
import { MouldingsController } from './mouldings.controller';
import { MouldingsService } from './mouldings.service';

@Module({
  controllers: [MouldingsController],
  providers: [MouldingsService],
})
export class MouldingsModule {}
