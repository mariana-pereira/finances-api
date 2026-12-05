import { Injectable } from '@nestjs/common';
import { ObjectiveRepository } from '../../domain/repositories/objective.repository';

@Injectable()
export class GetObjectiveUseCase {
  constructor(
    private objectiveRepository: ObjectiveRepository,
  ) {}

  async execute(id: string) {
    return this.objectiveRepository.findById(id);
  }
}