import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Env } from '../../env';
import { JwtStrategy } from '../auth/infra/security/jwt.strategy';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ObjectiveRepository } from './domain/repositories/objective.repository';
import { PrismaObjectiveRepository } from './infra/repositories/prisma-objective.repository';
import { CreateObjectiveUseCase } from './application/use-cases/create-objective.use-case';
import { GetObjectiveUseCase } from './application/use-cases/get-objective.use-case';
import { GetAllObjectivesUseCase } from './application/use-cases/get-all-objectives.use-case';
import { ObjectiveController } from './presentation/controllers/objective.controller';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      global: true,
      useFactory(config: ConfigService<Env, true>) {
        const secret = config.get('JWT_SECRET', { infer: true });

        return {
          secret,
        };
      },
    }),
  ],
  controllers: [ObjectiveController],
  providers: [
    PrismaService,
    JwtStrategy,
    JwtAuthGuard,

    {
      provide: ObjectiveRepository,
      useClass: PrismaObjectiveRepository,
    },

    CreateObjectiveUseCase,
    GetObjectiveUseCase,
    GetAllObjectivesUseCase,
  ],
  exports: [
    CreateObjectiveUseCase,
    GetObjectiveUseCase,
    GetAllObjectivesUseCase,
  ]

})
export class ObjectiveModule { }
