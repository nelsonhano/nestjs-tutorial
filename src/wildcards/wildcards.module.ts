import { Module } from '@nestjs/common';
import { WildcardsService } from './wildcards.service';
import { WildcardsController } from './wildcards.controller';

@Module({
  providers: [WildcardsService],
  controllers: [WildcardsController],
})
export class WildcardsModule {}
