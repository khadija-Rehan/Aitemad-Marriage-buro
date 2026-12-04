import fs from 'node:fs';
import path from 'node:path';
import { getMongoDb } from '@/lib/mongodb';

export type ApplicationStatus = 'new' | 'reviewed' | 'matched' | 'archived';

export interface StoredRegistration {
  refCode: string;
  status: ApplicationStatus;
  lookingFor: 'bride' | 'groom';
  fullName: string;
  age: number;
  height: string;
  maritalStatus: string;
  education: string;
  occupation: string;
  city: string;
  sectCaste: string;
  familyDetails: string;
  guardianRelation: string;
  phone: string;
  aboutSelf: string;
  prefAgeRange: string;
  prefHeight: string;
  prefMaritalStatus: string;
  prefEducation: string;
  prefProfession: string;
  prefCity: string;
  prefCasteSect: string;
  prefNotes: string;
  submittedAt: string;
  createdAtIso: string;
}

const COLLECTION_NAME = 'registrations';
const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'registrations.json');

function useMongo(): boolean {
  return Boolean(process.env.MONGODB_URI?.trim());
}

function ensureStore(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, '[]', 'utf-8');
  }
}

function readLocalRegistrations(): StoredRegistration[] {
  ensureStore();
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredRegistration[]) : [];
  } catch {
    return [];
  }
}

export async function readRegistrations(): Promise<StoredRegistration[]> {
  if (!useMongo()) {
    return readLocalRegistrations();
  }
  const db = await getMongoDb();
  return db
    .collection<StoredRegistration>(COLLECTION_NAME)
    .find({}, { projection: { _id: 0 } })
    .sort({ createdAtIso: -1 })
    .toArray();
}

export async function appendRegistration(
  entry: StoredRegistration
): Promise<void> {
  if (!useMongo()) {
    const existing = readLocalRegistrations();
    existing.unshift(entry);
    fs.writeFileSync(STORE_PATH, JSON.stringify(existing, null, 2), 'utf-8');
    return;
  }
  const db = await getMongoDb();
  await db
    .collection<StoredRegistration>(COLLECTION_NAME)
    .insertOne({ ...entry });
}

export async function updateRegistrationStatus(
  refCode: string,
  status: ApplicationStatus
): Promise<StoredRegistration | null> {
  if (!useMongo()) {
    const existing = readLocalRegistrations();
    const idx = existing.findIndex((item) => item.refCode === refCode);
    if (idx === -1) return null;
    existing[idx] = { ...existing[idx], status };
    fs.writeFileSync(STORE_PATH, JSON.stringify(existing, null, 2), 'utf-8');
    return existing[idx];
  }
  const db = await getMongoDb();
  const updated = await db
    .collection<StoredRegistration>(COLLECTION_NAME)
    .findOneAndUpdate(
      { refCode },
      { $set: { status } },
      { returnDocument: 'after', projection: { _id: 0 } }
    );
  return updated ?? null;
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 6) return '***-****';
  return `${digits.slice(0, 4)}-***-${digits.slice(-4)}`;
}
