import { Module } from '@nestjs/common';
import { DependencyInjectionService } from './dependency-injection.service';
import { DependencyInjectionController } from './dependency-injection.controller';

@Module({
  providers: [DependencyInjectionService],
  controllers: [DependencyInjectionController],
})
export class DependencyInjectionModule {}
