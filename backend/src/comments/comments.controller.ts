import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id.pipe';

@ApiTags('comments')
@Controller('leads/:id/comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  @ApiOperation({ summary: 'Add a comment to a lead' })
  create(@Param('id', ParseObjectIdPipe) leadId: string, @Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(leadId, createCommentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all comments for a lead' })
  findAll(@Param('id', ParseObjectIdPipe) leadId: string) {
    return this.commentsService.findAllByLeadId(leadId);
  }
}
