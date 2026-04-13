import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Lead, LeadDocument } from './schemas/lead.schema';
import { CreateLeadDto } from './dto/create-lead.dto';
import { QueryLeadDto } from './dto/query-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';

@Injectable()
export class LeadsService {
  constructor(@InjectModel(Lead.name) private leadModel: Model<LeadDocument>) {}

  async create(createLeadDto: CreateLeadDto): Promise<Lead> {
    const createdLead = new this.leadModel(createLeadDto);
    return createdLead.save();
  }

  async findAll(query: QueryLeadDto) {
    const { page = 1, limit = 10, status, q, sort = 'createdAt', order = 'desc' } = query;
    const filter: any = {};

    if (status) {
      filter.status = status;
    }

    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
        { company: { $regex: q, $options: 'i' } },
      ];
    }

    const sortOption: any = {};
    sortOption[sort] = order === 'asc' ? 1 : -1;

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.leadModel.find(filter).sort(sortOption).skip(skip).limit(limit).exec(),
      this.leadModel.countDocuments(filter).exec(),
    ]);

    return { data, total, page, limit };
  }

  async findOne(id: string): Promise<Lead | null> {
    return this.leadModel.findById(id).exec();
  }

  async update(id: string, updateLeadDto: UpdateLeadDto): Promise<Lead | null> {
    return this.leadModel.findByIdAndUpdate(id, updateLeadDto, { new: true }).exec();
  }

  async remove(id: string): Promise<Lead | null> {
    return this.leadModel.findByIdAndDelete(id).exec();
  }
}
