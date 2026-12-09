import mongoose, { Schema, type Document } from 'mongoose';

export type ProjectCategory = 'Completed Project' | 'Future Plans';

export interface ProjectDTO {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  timeframe: string;
  organization?: string;
  certificateId?: string;
  hasCipherDemo?: boolean;
  createdAt: string;
}

export interface ProjectDocument extends Document {
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  timeframe: string;
  organization?: string;
  certificateId?: string;
  hasCipherDemo?: boolean;
  createdAt: Date;
}

const projectSchema = new Schema<ProjectDocument>(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    category: {
      type: String,
      enum: ['Completed Project', 'Future Plans'],
      default: 'Future Plans',
      required: true,
    },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    techStack: { type: [String], default: [] },
    githubUrl: { type: String, trim: true, default: '' },
    liveUrl: { type: String, trim: true, default: '' },
    timeframe: { type: String, trim: true, default: '2026' },
    organization: { type: String, trim: true, default: '' },
    certificateId: { type: String, trim: true, default: '' },
    hasCipherDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ProjectModel =
  mongoose.models.Project || mongoose.model<ProjectDocument>('Project', projectSchema);
