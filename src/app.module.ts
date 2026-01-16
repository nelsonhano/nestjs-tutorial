import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReqestObjModule } from './reqest-obj/reqest-obj.module';
import { ResourceObjModule } from './resource-obj/resource-obj.module';
import { WildcardsModule } from './wildcards/wildcards.module';
import { RedirectModule } from './redirect/redirect.module';
import { RouteParametersModule } from './route-parameters/route-parameters.module';
import { SubDomainRoutingModule } from './sub-domain-routing/sub-domain-routing.module';
import { AsynchronicityModule } from './asynchronicity/asynchronicity.module';
import { RequestPayloadsModule } from './request-payloads/request-payloads.module';
import { QueryParametersModule } from './query-parameters/query-parameters.module';
import { FullResourceSampleModule } from './full-resource-sample/full-resource-sample.module';

@Module({
  imports: [
    ReqestObjModule,
    ResourceObjModule,
    WildcardsModule,
    RedirectModule,
    RouteParametersModule,
    SubDomainRoutingModule,
    AsynchronicityModule,
    RequestPayloadsModule,
    QueryParametersModule,
    FullResourceSampleModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
