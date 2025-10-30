import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'pegou no pau!';
  }
  getPinto(): string {
    return 'pegou no pinto!';
  }
  getNada(): string {
    return 'vai, pega em algo!';
  }
}
