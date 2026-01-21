import { Module } from '@nestjs/common';
import { AsynchronicityService } from './asynchronicity.service';
import { AsynchronicityController } from './asynchronicity.controller';

@Module({
  providers: [AsynchronicityService],
  controllers: [AsynchronicityController],
})
export class AsynchronicityModule {}
