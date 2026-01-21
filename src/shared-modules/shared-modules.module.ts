import { Module } from '@nestjs/common';
import { SharedModulesService } from './shared-modules.service';
import { SharedModulesController } from './shared-modules.controller';

@Module({
  providers: [SharedModulesService],
  controllers: [SharedModulesController],
})
export class SharedModulesModule {}
