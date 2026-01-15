import { Body, Controller, Post } from '@nestjs/common';
import { PayloadDto } from './dto/payload.dto/payload.dto';

@Controller('request-payloads')
export class RequestPayloadsController {
  @Post()
  createPayload(@Body() payload: PayloadDto) {
    // Implementation for creating a request payload
    return { message: 'Payload created successfully', data: payload };
  }
}
