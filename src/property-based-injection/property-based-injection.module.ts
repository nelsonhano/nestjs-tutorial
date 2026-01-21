import { Module } from '@nestjs/common';

import { PropertyBasedInjectionController } from './property-based-injection.controller';
import { PropertyBasedInjectionService } from './property-based-injection.service';

@Module({
  providers: [PropertyBasedInjectionService],
  controllers: [PropertyBasedInjectionController],
})
export class PropertyBasedInjectionModule {}
