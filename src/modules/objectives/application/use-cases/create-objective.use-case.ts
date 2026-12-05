import { Injectable } from '@nestjs/common';
import { ObjectiveDto } from '../dtos/objective.dto';
import { ObjectiveRepository } from '../../domain/repositories/objective.repository';

@Injectable()
export class CreateObjectiveUseCase {
  constructor(
    private objectiveRepository: ObjectiveRepository,
  ) {}

  async execute(input: ObjectiveDto) {
    return this.objectiveRepository.create(input);
  }
}
