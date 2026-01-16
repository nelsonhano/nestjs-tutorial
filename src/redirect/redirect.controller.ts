import { Controller, Get, Redirect } from '@nestjs/common';

@Controller('redirect')
export class RedirectController {
  // The are two type of redirect, Firstly the one that accept parameters and secondly the one that does not accept parameters.
  // In the first type of redirect the @Redirect() accepts parameters and based on those parameters it redirects to different routes.
  // In the second type of redirect the @Redirect() does not accept any parameters and it redirects to a fixed route.
  // The one with parameters is more dynamic and flexible as compared to the one without parameters and it expected to return
  // an object that contains the redirect URL and status code.

  //This without parameters
  @Get()
  @Redirect()
  redirectToParams(): { url: string; statusCode: number } {
    return {
      url: 'http://localhost:5000/redirect/redirected',
      statusCode: 302,
    };
  }

  //This with parameters
  @Get('/redirect-with-param')
  @Redirect('http://localhost:5000/redirect/redirected', 301)
  redirectToWithParams(): void {
    return;
  }

  @Get('/redirected')
  redirectTo(): { url: string; success: boolean } {
    return { url: 'redirect successful', success: true };
  }
}
