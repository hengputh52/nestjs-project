import {
  Post,
  Controller,
  UsePipes,
  ValidationPipe,
  Body,
} from '@nestjs/common';
import { RegisterService } from './register.service';
import { RegisterInputModel } from './register.model';
import {
  ApiBadRequestResponse,
  ApiOperation,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Sign In')
@Controller('auth/register')
export class RegisterController {
  constructor(private readonly registerService: RegisterService) {}

  @Post('')
  @ApiOperation({
    summary: 'Register with email',
  })
  @ApiOkResponse({ type: RegisterInputModel })
  @ApiBadRequestResponse({
    description: 'Invalid input or email already registered',
  })
  @UsePipes(new ValidationPipe({ transform: true }))
  async userRegister(@Body() body: RegisterInputModel) {
    return this.registerService.signIn(body);
  }
}
