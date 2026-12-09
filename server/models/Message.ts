import mongoose, { Schema, type Document } from 'mongoose';

export interface MessageDTO {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface MessageDocument extends Document {
  name: string;
  email: string;
  message: string;
  createdAt: Date;
}

const messageSchema = new Schema<MessageDocument>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { timestamps: true }
);

export const MessageModel =
  mongoose.models.Message || mongoose.model<MessageDocument>('Message', messageSchema);
