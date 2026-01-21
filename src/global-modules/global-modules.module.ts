import { Global, Module } from '@nestjs/common';

import { GlobalModulesController } from './global-modules.controller';
import { GlobalModulesService } from './global-modules.service';

@Global()
@Module({
  providers: [GlobalModulesService],
  controllers: [GlobalModulesController],
  exports: [GlobalModulesService],
})
export class GlobalModulesModule {}
