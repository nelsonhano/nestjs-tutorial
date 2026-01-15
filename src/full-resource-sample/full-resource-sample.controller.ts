import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

import { CreateDtoDto } from './dto';

@Controller('full-resource-sample')
export class FullResourceSampleController {
  @Get()
  getAllResources() {
    return `This action returns all resources. Request info`;
  }

  @Post()
  createResource(@Body() createDto: CreateDtoDto) {
    return `User data ${createDto.name}, ${createDto.email} and ${createDto.description} resource created successfully.`;
  }

  @Post('/:id')
  getUserById(@Param('id') id: string) {
    return `This action returns resource with id: ${id}`;
  }

  @Put('/:id')
  updateResource(@Param('id') id: string, @Body() updateDto: CreateDtoDto) {
    return `Resource with id: ${id} has been updated with data ${updateDto.name}, ${updateDto.email} and ${updateDto.description}`;
  }

  @Delete('/:id')
    deleteResource(@Param('id') id: string) {
    return `Resource with id: ${id} has been deleted successfully.`;
    }
}
