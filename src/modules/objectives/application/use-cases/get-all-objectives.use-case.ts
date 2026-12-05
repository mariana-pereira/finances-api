import { Injectable } from '@nestjs/common';
import { ObjectiveRepository } from '../../domain/repositories/objective.repository';

@Injectable()
export class GetAllObjectivesUseCase {
  constructor(
    private objectiveRepository: ObjectiveRepository,
  ) {}

  async execute(userId: string) {
    return this.objectiveRepository.findAll(userId);
  }
}
