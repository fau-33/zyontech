import { Controller, Get, Param } from '@nestjs/common';
import type { Project } from '../db/schema.js';
import { ProjectsService } from './projects.service.js';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get(':code')
  findByCode(@Param('code') code: string): Promise<Project> {
    return this.projectsService.findByCode(code);
  }
}
