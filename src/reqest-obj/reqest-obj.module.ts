import { Module } from '@nestjs/common';
import { ReqestObjService } from './reqest-obj.service';
import { ReqestObjController } from './reqest-obj.controller';

@Module({
  providers: [ReqestObjService],
  controllers: [ReqestObjController],
})
export class ReqestObjModule {}
