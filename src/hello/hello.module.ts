import { Module } from '@nestjs/common';
import { HelloController } from './hello.controller';
import { HelloService } from './hello.service';

@Module({
  controllers: [HelloController],
  providers: [HelloService],
  //   imports: [],  // import other modules
  exports: [HelloService], // export other services
})
export class HelloModule {}
