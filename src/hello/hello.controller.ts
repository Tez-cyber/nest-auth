import { Controller, Get } from '@nestjs/common';
import { HelloService } from './hello.service';
 
// incoming request and returning responses
@Controller('hello')
export class HelloController {
    // dependency injection
    constructor(private readonly helloService: HelloService) {}

    @Get('get-hello')
    getHello(): string {
        return this.helloService.getHello()
    }
}
 