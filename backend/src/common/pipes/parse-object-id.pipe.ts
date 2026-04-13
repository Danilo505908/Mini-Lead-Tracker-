import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseObjectIdPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    const isObjectId = /^[a-fA-F0-9]{24}$/.test(value);

    if (!isObjectId) {
      throw new BadRequestException('Invalid ObjectId format');
    }

    return value;
  }
}
