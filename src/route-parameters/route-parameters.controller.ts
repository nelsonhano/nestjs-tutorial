import { Controller, Get, Param } from '@nestjs/common';

@Controller('route-parameters')
export class RouteParametersController {
  //The purpose for route parameters is to capture dynamic values from the URL path.
  // For example, in a URL like /users/123, the '123' can be captured as a route parameter.
  //The key to capture the value is to define a route with a placeholder using a colon
  // (:) followed by the parameter name in the method decorator e.g., @Get('/users/:id').
  // Then, you can use the @Param() decorator to access the value of the route parameter in the method.

  @Get('/users/:id')
  getUserById(@Param('id') id: string) {
    return { parameter: `User ID is: ${id}` };
  }
}
