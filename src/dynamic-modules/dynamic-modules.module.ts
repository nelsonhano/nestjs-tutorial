import { DynamicModule, Module } from '@nestjs/common';

import { DynamicModulesController } from './dynamic-modules.controller';
import { DYNAMIC_MODULE_OPTIONS } from './dynamic-modules.constants';
import { DynamicModulesService } from './dynamic-modules.service';

@Module({})
export class DynamicModulesModule {
  static forRoot(options: { url: string }): DynamicModule {
    return {
      module: DynamicModulesModule,
      providers: [
        DynamicModulesService,
        {
          provide: DYNAMIC_MODULE_OPTIONS,
          useValue: options,
        },
      ],
      controllers: [DynamicModulesController],
      exports: [DYNAMIC_MODULE_OPTIONS, DynamicModulesService],
    };
  }
}
