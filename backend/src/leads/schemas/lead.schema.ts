import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type LeadDocument = Lead & Document;

@Schema({ timestamps: true })
export class Lead {
  @Prop({ required: true })
  name: string;

  @Prop()
  email?: string;

  @Prop()
  company?: string;

  @Prop({
    required: true,
    enum: ['NEW', 'CONTACTED', 'IN_PROGRESS', 'WON', 'LOST'],
    default: 'NEW',
  })
  status: string;

  @Prop()
  value?: number;

  @Prop()
  notes?: string;
}

export const LeadSchema = SchemaFactory.createForClass(Lead);

// Text Index for case-insensitive search on name, email, company
LeadSchema.index({ name: 'text', email: 'text', company: 'text' });
