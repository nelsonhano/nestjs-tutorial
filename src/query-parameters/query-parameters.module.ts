import { Module } from '@nestjs/common';
import { QueryParametersService } from './query-parameters.service';
import { QueryParametersController } from './query-parameters.controller';

@Module({
  providers: [QueryParametersService],
  controllers: [QueryParametersController],
})
export class QueryParametersModule {}
