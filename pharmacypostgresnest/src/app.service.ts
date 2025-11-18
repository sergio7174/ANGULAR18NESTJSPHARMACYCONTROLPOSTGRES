import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectConnection } from '@nestjs/typeorm';
import { Connection } from 'typeorm'

@Injectable()
export class AppService implements OnModuleInit {
  private readonly logger = new Logger(AppService.name);
  constructor(@InjectConnection() private connection: Connection) {}
  onModuleInit() {
    if (this.connection.isConnected) {
      this.logger.log('Successfully connected to PostgreSQL database!');
    } else {
      this.logger.error('Failed to connect to PostgreSQL database.');
    }
  }
}
