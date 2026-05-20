import { Injectable, BadRequestException } from '@nestjs/common';
import { genSalt, hash } from 'bcrypt';
import { RegisterInputModel } from './register.model';
import { UsersService } from 'src/users/users.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RegisterService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly usersService: UsersService,
  ) {}

  async signIn(body: RegisterInputModel) {
    const { name, email, password } = body;
    const isAlreadySignIn = await this.usersService.findUserEmail(email);
    if (isAlreadySignIn) {
      throw new BadRequestException('This email has already signed in');
    }
    const hashPassword = await hash(password, await genSalt(12));

    return this.prismaService.user.create({
      data: { name, email, password: hashPassword },
    });
  }
}
