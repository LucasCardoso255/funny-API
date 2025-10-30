import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly bilau: AppService) {}

  @Get()
  getNada(): string {
    return this.bilau.getNada();
  }

  @Get('pau')
  getHello(): string {
    return this.bilau.getHello();
  }

  @Get('pinto')
  getPinto(): string {
    return this.bilau.getPinto();
  }
}