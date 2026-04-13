import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Comment, CommentDocument } from './schemas/comment.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
import { Lead, LeadDocument } from '../leads/schemas/lead.schema';

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comment.name) private commentModel: Model<CommentDocument>,
    @InjectModel(Lead.name) private leadModel: Model<LeadDocument>,
  ) {}

  async create(leadId: string, createCommentDto: CreateCommentDto): Promise<Comment> {
    await this.ensureLeadExists(leadId);

    const createdComment = new this.commentModel({
      ...createCommentDto,
      leadId: new Types.ObjectId(leadId),
    });
    return createdComment.save();
  }

  async findAllByLeadId(leadId: string): Promise<Comment[]> {
    await this.ensureLeadExists(leadId);

    return this.commentModel.find({ leadId: new Types.ObjectId(leadId) }).sort({ createdAt: -1 }).exec();
  }

  private async ensureLeadExists(leadId: string): Promise<void> {
    const leadExists = await this.leadModel.exists({ _id: leadId });

    if (!leadExists) {
      throw new NotFoundException('Lead not found');
    }
  }
}
