import { Inject, Injectable } from '@nestjs/common';
import { DRIZZLE_DB, type Database } from '../db/index.js';
import { budgetLeads, type BudgetLead } from '../db/schema.js';
import type { CreateLeadDto } from './create-lead.schema.js';

@Injectable()
export class LeadsService {
  constructor(@Inject(DRIZZLE_DB) private readonly db: Database) {}

  async create(dto: CreateLeadDto): Promise<BudgetLead> {
    const [created] = await this.db
      .insert(budgetLeads)
      .values({
        name: dto.name,
        email: dto.email,
        phone: dto.phone ?? null,
        serviceType: dto.serviceType,
        notes: dto.notes ?? null,
      })
      .returning();

    return created;
  }
}
