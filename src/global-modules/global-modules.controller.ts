import { Controller, Get } from '@nestjs/common';

import { GlobalModulesService } from './global-modules.service';

@Controller('global-modules')
export class GlobalModulesController {
  constructor(private readonly globalModulesService: GlobalModulesService) {}
  @Get()
  getGlobal() {
    return this.globalModulesService.getGlobal();
  }
}
