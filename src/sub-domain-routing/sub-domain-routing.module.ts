import { Module } from '@nestjs/common';
import { SubDomainRoutingService } from './sub-domain-routing.service';
import { SubDomainRoutingController } from './sub-domain-routing.controller';

@Module({
  providers: [SubDomainRoutingService],
  controllers: [SubDomainRoutingController],
})
export class SubDomainRoutingModule {}
