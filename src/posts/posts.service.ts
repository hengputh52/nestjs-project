import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async create(data: {
    authorId: number;
    title: string;
    content: string;
    published?: boolean;
  }) {
    const user = await this.prisma.user.findUnique({
      where: { id: data.authorId },
    });
    if (!user) {
      throw new NotFoundException(`user with ${data.authorId} not found`);
    }
    return this.prisma.post.create({ data });
  }

  async findAll() {
    return this.prisma.post.findMany();
  }

  findOne(id: number) {
    return this.prisma.post.findUnique({
      where: { id },
      include: { author: true },
    });
  }

  async updatePost(
    id: number,
    data: { title?: string; content?: string; published?: boolean },
  ) {
    const postId = await this.prisma.post.findUnique({ where: { id } });
    if (!postId) {
      throw new NotFoundException(`post with ${id} not found`);
    }
    return this.prisma.post.update({
      where: { id },
      data,
    });
  }

  async deletePost(id: number) {
    const postId = await this.prisma.post.findUnique({ where: { id } });
    if (!postId) {
      throw new NotFoundException(`post with ${id} not found`);
    }
    return this.prisma.post.delete({ where: { id } });
  }
}
