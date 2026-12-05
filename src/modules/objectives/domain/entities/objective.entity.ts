export class Objective {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly target_amount: number,
    public readonly user_id: string,
  ) {}
}