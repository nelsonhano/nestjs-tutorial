import { Controller, Get, Param, Query } from '@nestjs/common';

@Controller('query-parameters')
export class QueryParametersController {
  // To perform query parameter operations we need the @Query decorator from NestJS, which is to get the
  // value in the request body.
  @Get()
  getQueryParameters(
    @Query('name') name: string,
    @Query('age') age: number,
  ): string {
    return `Name: ${name}, Age: ${age}`;
  }

  @Get('/:userId/:productId')
  getId(@Param() ids: { userId: string; productId: string }) {
    return ids;
  }
}
