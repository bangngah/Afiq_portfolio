import mongoose from 'mongoose';
import Project from '../models/Project.js';
import { connectDatabase } from '../config/database.js';

const projects = [
  {
    slug: 'personal-cloud',
    title: 'My personal cloud',
    summary: 'A place to document my Docker, Nextcloud, and Tailscale setup.',
    category: 'HOMELAB',
  },
  {
    slug: 'portfolio',
    title: 'This portfolio',
    summary: 'Learning MongoDB, Express, React, and Node.js by building this website.',
    category: 'WEB DEVELOPMENT',
  },
  {
    slug: 'next-experiment',
    title: 'The next experiment',
    summary: 'A placeholder for a future idea. Details will be added later.',
    category: 'LEARNING',
  },
];
// Insert missing starter records; preserve edits to existing projects.
try {
  await connectDatabase();
  for (const [order, p] of projects.entries())
    await Project.updateOne(
      { slug: p.slug },
      { $setOnInsert: { ...p, order, featured: true, published: true } },
      { upsert: true },
    );
  console.log('Starter previews inserted; existing records left unchanged.');
} catch (error) {
  console.error(error.name);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
