import 'dotenv/config';
import { db } from './index.js';
import { projects } from './schema.js';

async function seed() {
  const result = await db
    .insert(projects)
    .values({
      code: 'ZYON01',
      clientName: 'Cliente Demonstração',
      title: 'Landing Page ZyonTech',
      stage: 'Desenvolvimento',
    })
    .onConflictDoNothing({ target: projects.code })
    .returning();

  if (result.length > 0) {
    console.log('Seed executado: projeto inserido ->', result[0]);
  } else {
    console.log(
      'Seed executado: projeto ZYON01 já existia (nenhuma duplicação).',
    );
  }
}

await seed();
