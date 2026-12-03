import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import type { BudgetLead } from '../db/schema.js';
import { createLeadSchema, type CreateLeadDto } from './create-lead.schema.js';
import { LeadsService } from './leads.service.js';

@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body(new ZodValidationPipe(createLeadSchema)) body: CreateLeadDto,
  ): Promise<BudgetLead> {
    return this.leadsService.create(body);
  }
}
