import { Inject, Injectable } from '@nestjs/common';

import { DYNAMIC_MODULE_OPTIONS } from './dynamic-modules.constants';

@Injectable()
export class DynamicModulesService {
  constructor(
    @Inject(DYNAMIC_MODULE_OPTIONS) private options: { url: string },
  ) {}

  getUrl(): string {
    return this.options.url;
  }
}
