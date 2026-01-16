import { Controller, Get, HostParam } from '@nestjs/common';

@Controller({ host: ':api.localhost' })
export class SubDomainRoutingController {
  @Get('/health')
  healthCheck(@HostParam('api') api: string) {
    return { status: 'ok', subdomain: api };
  }

  // For sub-domain routing, we use the @HostParam() decorator to capture dynamic values from the sub-domain part of the URL.
  // In the controller decorator above we will have to pass an object with a host property defining the sub-domain pattern.
  // for local testing, we can use 'localhost' as the main domain and define sub-domains like 'api.localhost'.
  // for hosted domains, it would be like 'api.example.com'. but when we want to get the sub-domain value, dynamic
  // we define a placeholder using a colon (:) followed by the parameter name in the host property e.g., ':api.localhost'.
  // Then, we can use the @HostParam() decorator to access the value of the sub-domain parameter in the method.
}
