import { Body, Controller, Get, Post } from '@nestjs/common';

import { GlobalModulesService } from 'src/global-modules/global-modules.service';
import { CreatCatDto } from './dto/creat-cat.dto/creat-cat.dto';
import { ServicesService } from './services.service';

@Controller('services')
export class ServicesController {
  constructor(
    private readonly catService: ServicesService,
    private readonly globalModulesService: GlobalModulesService,
  ) {}

  @Post()
  createPet(@Body() payload: CreatCatDto) {
    return this.catService.create(payload);
  }

  // @Get()
  // getAllPets() {
  //   return this.catService.findAll();
  // }

  @Get()
  globalMOdule() {
    return this.globalModulesService.getGlobal();
  }
}
