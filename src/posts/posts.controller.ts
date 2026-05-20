import { Get, Controller, Post, Body, Param, Patch, ParseIntPipe, Delete } from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  create(
    @Body()
    data: {
      authorId: number;
      title: string;
      content: string;
      published?: boolean;
    },
  ) {
    return this.postsService.create(data);
  }

  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { title?: string; content?: string; published?: boolean },
  ) {
    return this.postsService.updatePost(id, data);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.deletePost(id);
  }
}
