import { Controller, Get, Post, Body, Patch, Param, Delete, Query, NotFoundException } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { QueryLeadDto } from './dto/query-lead.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id.pipe';

@ApiTags('leads')
@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new lead' })
  @ApiResponse({ status: 201, description: 'Lead created successfully' })
  create(@Body() createLeadDto: CreateLeadDto) {
    return this.leadsService.create(createLeadDto);
  }

  @Get()
  @ApiOperation({ summary: 'List and filter leads' })
  findAll(@Query() query: QueryLeadDto) {
    return this.leadsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a lead by ID' })
  async findOne(@Param('id', ParseObjectIdPipe) id: string) {
    const lead = await this.leadsService.findOne(id);
    if (!lead) throw new NotFoundException('Lead not found');
    return lead;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a lead' })
  async update(@Param('id', ParseObjectIdPipe) id: string, @Body() updateLeadDto: UpdateLeadDto) {
    const lead = await this.leadsService.update(id, updateLeadDto);
    if (!lead) throw new NotFoundException('Lead not found');
    return lead;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a lead' })
  async remove(@Param('id', ParseObjectIdPipe) id: string) {
    const deleted = await this.leadsService.remove(id);
    if (!deleted) throw new NotFoundException('Lead not found');
    return { success: true };
  }
}
