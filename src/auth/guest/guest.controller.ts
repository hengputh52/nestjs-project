import {
  Body,
  Controller,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { GuestService } from './guest.service';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { GuestInputModel } from './guest.model';

@ApiTags('Guest Sign in')
@Controller('auth/register/guest')
export class GuestController {
  constructor(private readonly guestService: GuestService) {}

  @Post('')
  @ApiOperation({ summary: 'Register as guest' })
  @ApiOkResponse({ type: GuestInputModel })
  @ApiBadRequestResponse({ description: 'Error register' })
  @UsePipes(new ValidationPipe({ transform: true }))
  async guestRegister(@Body() body: GuestInputModel) {
    return this.guestService.signInAsGuest(body);
  }
}
