import mongoose, { Schema, Document } from 'mongoose';

export interface ITemple extends Document {
  district: string;
  divisionalSecretariat: string;
  templeName: string;
  address: string;
  regNumber: string;
  gnDivision: string;
  chiefMonkName: string;
  samaneraCount: number;
  upasampadaCount: number;
  hasDhammaSchool: 'ඇත' | 'නැත';
  dhammaSchool?: {
    name: string;
    address: string;
    regNumber: string;
    gnDivision: string;
    teachers: {
      monk: number;
      male: number;
      female: number;
    };
    students: {
      male: number;
      female: number;
    };
  };
}

const TempleSchema: Schema = new Schema({
  district: { type: String, required: true },
  divisionalSecretariat: { type: String, required: true },
  templeName: { type: String, required: true },
  address: { type: String, required: true },
  regNumber: { type: String, required: true },
  gnDivision: { type: String, required: true },
  chiefMonkName: { type: String, required: true },
  samaneraCount: { type: Number, required: true, default: 0 },
  upasampadaCount: { type: Number, required: true, default: 0 },
  hasDhammaSchool: { type: String, enum: ['ඇත', 'නැත'], required: true },
  dhammaSchool: {
    name: { type: String },
    address: { type: String },
    regNumber: { type: String },
    gnDivision: { type: String },
    teachers: {
      monk: { type: Number, default: 0 },
      male: { type: Number, default: 0 },
      female: { type: Number, default: 0 },
    },
    students: {
      male: { type: Number, default: 0 },
      female: { type: Number, default: 0 },
    },
  },
}, { timestamps: true });

export default mongoose.models.Temple || mongoose.model<ITemple>('Temple', TempleSchema);
