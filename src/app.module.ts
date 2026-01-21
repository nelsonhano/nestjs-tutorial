import { Module } from '@nestjs/common';

import { PropertyBasedInjectionModule } from './property-based-injection/property-based-injection.module';
import { FeatureModulesModule } from './feature-modules/feature-modules.module';
import { SharedModulesModule } from './shared-modules/shared-modules.module';
import { ModulesModule } from './modules/modules.module';

import { FeatureModulesController } from './feature-modules/feature-modules.controller';
import { ModuleReExportingController } from './module-re-exporting/module-re-exporting.controller';
import { AppController } from './app.controller';

import { ModuleReExportingService } from './module-re-exporting/module-re-exporting.service';
import { FeatureModulesService } from './feature-modules/feature-modules.service';
import { AppService } from './app.service';
import { DependencyInjectionModule } from './dependency-injection/dependency-injection.module';
import { GlobalModulesModule } from './global-modules/global-modules.module';
import { ServicesModule } from './services/services.module';
import { DynamicModulesModule } from './dynamic-modules/dynamic-modules.module';

@Module({
  imports: [
    PropertyBasedInjectionModule,
    ModulesModule,
    FeatureModulesModule,
    SharedModulesModule,
    DependencyInjectionModule,
    GlobalModulesModule,
    ServicesModule,
    DynamicModulesModule.forRoot({ url: 'https://nestjs.com' }),
  ],
  controllers: [
    AppController,
    FeatureModulesController,
    ModuleReExportingController,
  ],
  providers: [AppService, FeatureModulesService, ModuleReExportingService],
})
export class AppModule {}
