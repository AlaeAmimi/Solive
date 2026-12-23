import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChantiersModule } from './chantiers/chantiers.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { LotsModule } from './lots/lots.module';
import { RapportsModule } from './rapports/rapports.module';
import { ConfigModule } from '@nestjs/config';




@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true, 
    }),

    ChantiersModule,
    AuthModule,
    UsersModule,
    LotsModule,
    RapportsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
