import { Module } from '@nestjs/common';
import { TelegramModule } from './telegram';

@Module({
  imports: [TelegramModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
