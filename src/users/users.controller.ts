import {
  Controller,
  Get,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // @Post()
  // create(@Body() createUserDto: { email: string; name?: string }) {
  //   return this.usersService.create(createUserDto);
  // }

  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @Get(':email')
  async findUserEmail(@Param('email') email: string) {
    return this.usersService.findUserEmail(email);
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() data: { email?: string; name?: string },
  ) {
    return this.usersService.update(id, data);
  }

  // @Delete(':id')
  // async remove(@Param('id', ParseIntPipe) id: number) {
  //   return this.usersService.remove(id);
  // }
}
