import { Controller, Get } from '@nestjs/common';
import { DynamicModulesService } from './dynamic-modules.service';

@Controller('dynamic-modules')
export class DynamicModulesController {
  constructor(private readonly dynamicModulesService: DynamicModulesService) {}
  @Get('log')
  logUrl(): string {
    return this.dynamicModulesService.getUrl();
  }
}
