import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlayersModule } from './players/players.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'aws-1-ap-northeast-2.pooler.supabase.com',
      port: 5432,
      username: 'postgres.ibgtfjevzgajexyyqqzf',
      password: 'wjstngy123!',
      database: 'postgres',
      autoLoadEntities: true,
      synchronize: true, // 개발 환경에서만 true, 운영에서는 false 권장
      ssl: { rejectUnauthorized: false }, // supabase는 SSL 필요
    }),
    PlayersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
