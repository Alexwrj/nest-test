import {ArgumentMetadata, BadRequestException, Injectable, PipeTransform} from '@nestjs/common';

const BAD_WORDS = ['дурак', 'test', 'badword'];

@Injectable()
export class ValidateTodoPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (!value || typeof value.title !== 'string' || !value.title.trim()) {
      throw new BadRequestException('Поле title обязательно и не должно быть пустым');
    }

    if (value.title.length > 50) {
      throw new BadRequestException('Title слишком длинный (максимум 50 символов)');
    }

    if (BAD_WORDS.some(word => value.title.toLowerCase().includes(word))) {
      throw new BadRequestException('Title содержит недопустимые слова');
    }

    return value;
  }
}
