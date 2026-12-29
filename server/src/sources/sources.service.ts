import { BadRequestException, Injectable } from '@nestjs/common';
import type { Source } from './source.interface.js';

@Injectable()
export class SourcesService {
  // Записи живут только в памяти процесса: перезапуск NestJS очищает массив.
  private readonly sources: Source[] = [];
  private nextId = 1;

  findAll(): Source[] {
    return this.sources;
  }

  create(title: unknown): Source {
    // Тело запроса приходит извне, поэтому тип поля проверяется на сервере.
    if (typeof title !== 'string' || title.trim() === '') {
      throw new BadRequestException('Название источника не может быть пустым');
    }

    const source: Source = {
      id: this.nextId++,
      title: title.trim(),
      createdAt: new Date().toISOString(),
    };
    this.sources.push(source);
    return source;
  }
}
