import { Module } from '@nestjs/common';
import { ResourceObjService } from './resource-obj.service';
import { ResourceObjController } from './resource-obj.controller';

@Module({
  providers: [ResourceObjService],
  controllers: [ResourceObjController],
})
export class ResourceObjModule {}
