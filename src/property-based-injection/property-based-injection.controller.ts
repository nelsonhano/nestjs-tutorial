import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { PropertyBasedInjectionService } from './property-based-injection.service';
import { CreatCatDto } from 'src/services/dto/creat-cat.dto/creat-cat.dto';

@Controller('property-based-injection')
export class PropertyBasedInjectionController {
  @Inject(PropertyBasedInjectionService)
  private readonly pBI: PropertyBasedInjectionService;

  @Post()
  createPet(@Body() dto: CreatCatDto) {
    return this.pBI.create(dto);
  }

  @Get()
  findAllPets(): CreatCatDto[] {
    return this.pBI.findAll();
  }
}
