import { Injectable } from '@nestjs/common';
import { genSalt } from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';
import { GuestInputModel } from './guest.model';

@Injectable()
export class GuestService {
  constructor(private readonly prisma: PrismaService) {}

  async signInAsGuest(body: GuestInputModel) {
    const { name } = body;
    const guest_token = await genSalt(12);
    return this.prisma.user.create({
      data: { name, guest_token: guest_token },
    });
  }
}
