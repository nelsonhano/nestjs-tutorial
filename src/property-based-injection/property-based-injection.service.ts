import { Injectable } from '@nestjs/common';

import { CreatCatDto } from 'src/services/dto/creat-cat.dto/creat-cat.dto';

@Injectable()
export class PropertyBasedInjectionService {
  private readonly createDto: CreatCatDto[] = [];
  private petId = 0;

  create(dto: CreatCatDto) {
    this.petId += 1;

    const newDto = {
      ...dto,
      petId: this.petId,
    };
    return this.createDto.push(newDto);
  }

  findAll(): CreatCatDto[] {
    return this.createDto;
  }
}
