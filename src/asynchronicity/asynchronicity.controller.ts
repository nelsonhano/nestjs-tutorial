import { Controller, Get } from '@nestjs/common';

@Controller('asynchronicity')
export class AsynchronicityController {
  //Every asynchronous operation in JavaScript returns a Promise object.

  //Promises have three states:
  //1. Pending: The initial state, neither fulfilled nor rejected.
  //2. Fulfilled: The operation completed successfully.
  //3. Rejected: The operation failed.

  @Get()
  async getData(): Promise<any> {
    // Simulating an asynchronous operation using a Promise
    const data = await new Promise<string>((resolve, reject) => {
      setTimeout(() => {
        resolve('Asynchronous Data Retrieved Successfully!');
      }, 20); // Simulates a 2-second delay
    });
    return { message: data };
  }
}
