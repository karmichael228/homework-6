import { Module } from '@nestjs/common';
import { SourcesModule } from './sources/sources.module.js';

@Module({
  imports: [SourcesModule],
})
export class AppModule {}
