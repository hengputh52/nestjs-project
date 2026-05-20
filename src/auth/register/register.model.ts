import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class RegisterInputModel {
  @ApiProperty({ description: 'User name' })
  @IsNotEmpty()
  @IsString()
  readonly name!: string;

  @ApiProperty({ description: 'email' })
  @IsNotEmpty()
  @IsString()
  readonly email!: string;

  @ApiProperty({ description: 'password' })
  @IsNotEmpty()
  @IsString()
  @Length(8, 255)
  readonly password!: string;
}
