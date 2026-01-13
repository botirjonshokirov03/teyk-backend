import { Injectable, OnModuleInit } from '@nestjs/common';
import { Telegraf } from 'telegraf';

@Injectable()
export class TelegramService implements OnModuleInit {
  private bot: Telegraf;

  constructor() {
    this.bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN!);
    this.setupCommands();
  }

  private setupCommands() {
    this.bot.start((ctx) => {
      ctx.reply('Xush kelibsiz!', {
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: 'Ochish',
                web_app: { url: 'https://teyk.vercel.app/' },
              },
            ],
          ],
        },
      });
    });
  }

  onModuleInit() {
    this.bot.launch();
  }

  getBot(): Telegraf {
    return this.bot;
  }
}
