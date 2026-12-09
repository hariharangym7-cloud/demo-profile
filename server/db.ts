import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { ProjectModel, type ProjectCategory, type ProjectDTO } from './models/Project';
import { MessageModel, type MessageDTO } from './models/Message';
import { INITIAL_PROJECTS } from './seedData';

interface LocalStore {
  projects: ProjectDTO[];
  messages: MessageDTO[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'portfolio-db.json');

let usingMongo = false;

function readLocalStore(): LocalStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const seededProjects: ProjectDTO[] = INITIAL_PROJECTS.map((item, index) => ({
      ...item,
      id: `seed-${index + 1}-${crypto.randomUUID().slice(0, 8)}`,
      createdAt: new Date(Date.now() - index * 60000).toISOString(),
    }));
    const initial: LocalStore = { projects: seededProjects, messages: [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  const parsed = JSON.parse(raw) as Partial<LocalStore>;
  return {
    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    messages: Array.isArray(parsed.messages) ? parsed.messages : [],
  };
}

function writeLocalStore(store: LocalStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function normalizeMongoProject(doc: {
  _id: unknown;
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  timeframe?: string;
  organization?: string;
  certificateId?: string;
  hasCipherDemo?: boolean;
  createdAt?: Date;
}): ProjectDTO {
  return {
    id: String(doc._id),
    title: doc.title,
    category: doc.category,
    description: doc.description,
    techStack: doc.techStack ?? [],
    githubUrl: doc.githubUrl ?? '',
    liveUrl: doc.liveUrl ?? '',
    timeframe: doc.timeframe ?? '2026',
    organization: doc.organization ?? '',
    certificateId: doc.certificateId ?? '',
    hasCipherDemo: Boolean(doc.hasCipherDemo),
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
  };
}

export async function connectDatabase(): Promise<{ mode: 'mongodb' | 'local-json' }> {
  const uri = process.env.MONGODB_URI?.trim();
  const isConfigured =
    Boolean(uri) &&
    !uri!.includes('<username>') &&
    !uri!.includes('<password>') &&
    !uri!.includes('MY_MONGODB_URI');

  if (isConfigured && uri) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 4500 });
      usingMongo = true;
      const count = await ProjectModel.countDocuments();
      if (count === 0) {
        await ProjectModel.insertMany(INITIAL_PROJECTS);
      }
      console.log('Database connected: MongoDB via Mongoose');
      return { mode: 'mongodb' };
    } catch (error) {
      console.warn('MongoDB connection failed, falling back to persistent local JSON store:', (error as Error).message);
      usingMongo = false;
    }
  }

  readLocalStore();
  console.log('Database connected: Persistent local JSON store (data/portfolio-db.json)');
  return { mode: 'local-json' };
}

export function getDatabaseMode(): 'mongodb' | 'local-json' {
  return usingMongo ? 'mongodb' : 'local-json';
}

export async function listProjects(): Promise<ProjectDTO[]> {
  if (usingMongo) {
    const docs = await ProjectModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((doc) => normalizeMongoProject(doc as unknown as Parameters<typeof normalizeMongoProject>[0]));
  }
  const store = readLocalStore();
  return [...store.projects].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export interface CreateProjectInput {
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  timeframe?: string;
  organization?: string;
  certificateId?: string;
}

export async function createProject(input: CreateProjectInput): Promise<ProjectDTO> {
  if (usingMongo) {
    const created = await ProjectModel.create({
      ...input,
      hasCipherDemo: false,
    });
    return normalizeMongoProject(created.toObject());
  }
  const store = readLocalStore();
  const newProject: ProjectDTO = {
    id: `proj-${crypto.randomUUID().slice(0, 12)}`,
    title: input.title,
    category: input.category,
    description: input.description,
    techStack: input.techStack,
    githubUrl: input.githubUrl ?? '',
    liveUrl: input.liveUrl ?? '',
    timeframe: input.timeframe || (input.category === 'Future Plans' ? 'Planned · 2027' : '2026'),
    organization: input.organization ?? '',
    certificateId: input.certificateId ?? '',
    hasCipherDemo: false,
    createdAt: new Date().toISOString(),
  };
  store.projects.unshift(newProject);
  writeLocalStore(store);
  return newProject;
}

export async function removeProject(id: string): Promise<boolean> {
  if (usingMongo) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return false;
    }
    const deleted = await ProjectModel.findByIdAndDelete(id);
    return Boolean(deleted);
  }
  const store = readLocalStore();
  const initialLength = store.projects.length;
  store.projects = store.projects.filter((project) => project.id !== id);
  if (store.projects.length === initialLength) {
    return false;
  }
  writeLocalStore(store);
  return true;
}

export interface CreateMessageInput {
  name: string;
  email: string;
  message: string;
}

export async function createMessage(input: CreateMessageInput): Promise<MessageDTO> {
  if (usingMongo) {
    const saved = await MessageModel.create(input);
    return {
      id: String(saved._id),
      name: saved.name,
      email: saved.email,
      message: saved.message,
      createdAt: saved.createdAt.toISOString(),
    };
  }
  const store = readLocalStore();
  const saved: MessageDTO = {
    id: `msg-${crypto.randomUUID().slice(0, 12)}`,
    name: input.name,
    email: input.email,
    message: input.message,
    createdAt: new Date().toISOString(),
  };
  store.messages.unshift(saved);
  writeLocalStore(store);
  return saved;
}
