import { Controller, Get, Post, Req } from '@nestjs/common';
import type { Request } from 'express';

@Controller('reqest-obj')
export class ReqestObjController {
  @Get()
  // The req object help to access request data like headers, params, body, etc.
  // either we using express or fastify but in this case we are using express
  getReqObj(@Req() req: Request): { message: string } {
    console.log(req);
    return { message: 'This is the ReqestObj endpoint' };
  }

  @Post()
  postReqObj(@Req() req: Request): { message: string } {
    console.log(req);
    return { message: 'POST request to ReqestObj endpoint' };
  }
}
