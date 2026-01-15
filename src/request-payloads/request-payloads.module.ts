import { Module } from '@nestjs/common';
import { RequestPayloadsService } from './request-payloads.service';
import { RequestPayloadsController } from './request-payloads.controller';

@Module({
  providers: [RequestPayloadsService],
  controllers: [RequestPayloadsController],
})
export class RequestPayloadsModule {}
