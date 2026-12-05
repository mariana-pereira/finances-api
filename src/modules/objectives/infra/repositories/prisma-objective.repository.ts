import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../prisma/prisma.service';
import { ObjectiveRepository } from '../../domain/repositories/objective.repository';
import { ObjectiveDto } from '../../application/dtos/objective.dto';
import { Objective } from '../../domain/entities/objective.entity';

@Injectable()
export class PrismaObjectiveRepository implements ObjectiveRepository {
  constructor(private prisma: PrismaService) { }

  async create(objective: ObjectiveDto): Promise<Objective> {
    const data = await this.prisma.objective.create({
      data: {
        id: objective.id,
        name: objective.name,
        target_amount: objective.target_amount,
        user_id: objective.user_id
      },
    });
    return new Objective(data.id, data.name, data.target_amount, data.user_id);
  }

  async findById(id: string): Promise<Objective | null> {
    const obj = await this.prisma.objective.findUnique({ where: { id } });
    if (!obj) return null;
    return new Objective(obj.id, obj.name, obj.target_amount, obj.user_id);
  }

  async findAll(userId: string): Promise<Objective[] | null> {
    const data = await this.prisma.objective.findMany({ where: { user_id: userId } });
    if (!data) return null;

    return data.map(
      (obj) =>
        new Objective(
          obj.id,
          obj.name,
          obj.target_amount,
          obj.user_id,
        ),
    );
  }
}
