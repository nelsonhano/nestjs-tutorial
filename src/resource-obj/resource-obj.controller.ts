import { Controller, Get } from '@nestjs/common';

@Controller('resource-obj')
export class ResourceObjController {
  //The resource object controller help to manage resource objects and how resource objects are represented
  // when not in object or array form it send the direct response, but when in object or array form it send as a json response

  @Get()
  getResourceObjects(): { id: number; type: string }[] {
    return [
      { id: 1, type: 'ResourceA' },
      { id: 2, type: 'ResourceB' },
    ];
  }
}
