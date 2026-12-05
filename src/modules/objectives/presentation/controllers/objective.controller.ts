import { Body, Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { CreateObjectiveUseCase } from "../../application/use-cases/create-objective.use-case";
import { GetObjectiveUseCase } from "../../application/use-cases/get-objective.use-case";
import { GetAllObjectivesUseCase } from "../../application/use-cases/get-all-objectives.use-case";
import { JwtAuthGuard } from "../../../../common/guards/jwt-auth.guard";
import { ZodValidationPipe } from "../../../../common/pipes/zod-validation-pipe";
import { ObjectiveDto } from "../../application/dtos/objective.dto";
import { CurrentUser } from "../../../auth/presentation/decorators/current-user-decorator";
import { JwtPayload } from "../../../auth/types/jwt-payload.type";
import { objectiveSchema } from "../schemas/objective.schema";


@Controller('objectives')
export class ObjectiveController {
  constructor(
    private readonly createObjectiveUseCase: CreateObjectiveUseCase,
    private readonly getObjectiveUseCase: GetObjectiveUseCase,
    private readonly getAllObjectivesUseCase: GetAllObjectivesUseCase,
  ) { }

  @Post()
  @UseGuards(JwtAuthGuard)
  async createObjective(
    @Body(new ZodValidationPipe(objectiveSchema)) body: ObjectiveDto,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.createObjectiveUseCase.execute({
      ...body,
      user_id: user.sub,
    });
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async getAllObjectives(
    id: string,
  ) {
    return this.getAllObjectivesUseCase.execute(id)
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async getObjective(
    @Param('id') id: string,
  ) {
    return this.getObjectiveUseCase.execute(id)
  }
}
