import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GuestInputModel {
  @ApiProperty({ description: 'name' })
  @IsNotEmpty()
  @IsString()
  readonly name!: string;
}
