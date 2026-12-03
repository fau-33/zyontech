import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { eq, sql } from 'drizzle-orm';
import { DRIZZLE_DB, type Database } from '../db/index.js';
import { projects, type Project } from '../db/schema.js';

@Injectable()
export class ProjectsService {
  constructor(@Inject(DRIZZLE_DB) private readonly db: Database) {}

  async findByCode(code: string): Promise<Project> {
    const normalizedCode = code.trim().toUpperCase();

    const [project] = await this.db
      .select()
      .from(projects)
      .where(eq(sql`upper(${projects.code})`, normalizedCode))
      .limit(1);

    if (!project) {
      throw new NotFoundException(
        `Projeto não encontrado para o código "${normalizedCode}".`,
      );
    }

    return project;
  }
}
