import 'dotenv/config';
import mongoose from 'mongoose';
import { ProjectModel } from './models/Project';
import { INITIAL_PROJECTS } from './seedData';

async function runSeed() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || uri.includes('<username>')) {
    console.error('Please configure a valid MONGODB_URI in your .env file before running the MongoDB seed script.');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    await ProjectModel.deleteMany({});
    const inserted = await ProjectModel.insertMany(INITIAL_PROJECTS);
    console.log(`Seeded ${inserted.length} projects into MongoDB.`);
  } catch (error) {
    console.error('Failed to seed MongoDB:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();
