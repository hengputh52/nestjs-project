import { Module } from '@nestjs/common';
import { RegisterController } from './register.controller';
import { RegisterService } from './register.service';
import { UsersService } from 'src/users/users.service';
@Module({
  controllers: [RegisterController],
  providers: [RegisterService, UsersService],
})
export class RegisterModule {}
