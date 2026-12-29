import { BadRequestException, Injectable } from '@nestjs/common';
import type { Source } from './source.interface.js';

const MAX_TITLE_LENGTH = 200;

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

    const trimmed = title.trim();
    if (trimmed.length > MAX_TITLE_LENGTH) {
      throw new BadRequestException(
        `Название не может быть длиннее ${MAX_TITLE_LENGTH} символов`,
      );
    }

    const source: Source = {
      id: this.nextId++,
      title: trimmed,
      createdAt: new Date().toISOString(),
    };
    this.sources.push(source);
    return source;
  }
}
