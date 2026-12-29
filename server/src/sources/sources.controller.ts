import { Body, Controller, Get, Post } from '@nestjs/common';
import type { Source } from './source.interface.js';
import { SourcesService } from './sources.service.js';

@Controller('sources')
export class SourcesController {
  constructor(private readonly sourcesService: SourcesService) {}

  @Get()
  findAll(): Source[] {
    return this.sourcesService.findAll();
  }

  @Post()
  create(@Body('title') title: unknown): Source {
    return this.sourcesService.create(title);
  }
}
