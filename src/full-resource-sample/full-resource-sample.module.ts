import { Module } from '@nestjs/common';
import { FullResourceSampleService } from './full-resource-sample.service';
import { FullResourceSampleController } from './full-resource-sample.controller';

@Module({
  providers: [FullResourceSampleService],
  controllers: [FullResourceSampleController],
})
export class FullResourceSampleModule {}
