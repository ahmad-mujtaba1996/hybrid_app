/* eslint-disable @typescript-eslint/no-unused-vars */
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello')
  getHello(): string {
    return 'Hello from Rest API';
  }

  @MessagePattern({ cmd: 'get_status' })
  getStatus(data: any): string {
    console.log('Microservice is received', data);
    return 'Microservice is Active';
  }
}
