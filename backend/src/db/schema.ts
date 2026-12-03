import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const budgetLeads = pgTable('budget_leads', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  serviceType: text('service_type').notNull(),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  clientName: text('client_name').notNull(),
  title: text('title').notNull(),
  stage: text('stage').notNull().default('Briefing'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type BudgetLead = typeof budgetLeads.$inferSelect;
export type NewBudgetLead = typeof budgetLeads.$inferInsert;
export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
