import { Objective } from "../entities/objective.entity";

export abstract class ObjectiveRepository {
  abstract create(objective: Objective): Promise<Objective>;
  abstract findById(id: string): Promise<Objective | null>;
  abstract findAll(userId: string): Promise<Objective[] | null>;
}