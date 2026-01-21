import { Injectable } from '@nestjs/common';

@Injectable()
export class GlobalModulesService {
  getGlobal(): string {
    return 'Global Module';
  }
}
