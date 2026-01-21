import { Module } from '@nestjs/common';
import { RouteParametersService } from './route-parameters.service';
import { RouteParametersController } from './route-parameters.controller';

@Module({
  providers: [RouteParametersService],
  controllers: [RouteParametersController],
})
export class RouteParametersModule {}
