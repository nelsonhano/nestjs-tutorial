import { Controller, Get } from '@nestjs/common';

@Controller('wildcards')
export class WildcardsController {
  // wildcards is a aspect of routing that allows you to define flexible URL patterns
  // that can match multiple paths using special characters like * (asterisk) and ? (question mark).
  @Get('*')
  getWildcardsInfo(): { id: number; description: string }[] {
    return [
      { id: 1, description: 'Wildcard routes enable dynamic URL matching.' },
      {
        id: 2,
        description: 'They are useful for handling various URL patterns.',
      },
    ];
  }
}
