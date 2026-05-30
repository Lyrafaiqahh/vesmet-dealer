import fs from 'fs';
import path from 'path';

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  model: string;
  type: 'Beli Unit' | 'Test Ride' | 'Servis';
  notes?: string;
  status: 'Pending' | 'Dihubungi' | 'Selesai';
  createdAt: string;
}

const DB_PATH = path.join(process.cwd(), 'src', 'data', 'inquiries.json');

// Ensure parent directories and file exist
function ensureDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2), 'utf-8');
  }
}

export function getInquiries(): Inquiry[] {
  try {
    ensureDb();
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return [];
  }
}

export function saveInquiry(inquiryData: Omit<Inquiry, 'id' | 'createdAt' | 'status'>): Inquiry {
  ensureDb();
  const inquiries = getInquiries();
  
  const newInquiry: Inquiry = {
    ...inquiryData,
    id: `inq_${Math.random().toString(36).substr(2, 9)}`,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };
  
  inquiries.push(newInquiry);
  fs.writeFileSync(DB_PATH, JSON.stringify(inquiries, null, 2), 'utf-8');
  return newInquiry;
}

export function updateInquiryStatus(id: string, status: 'Pending' | 'Dihubungi' | 'Selesai'): boolean {
  ensureDb();
  const inquiries = getInquiries();
  const index = inquiries.findIndex(item => item.id === id);
  
  if (index !== -1) {
    inquiries[index].status = status;
    fs.writeFileSync(DB_PATH, JSON.stringify(inquiries, null, 2), 'utf-8');
    return true;
  }
  
  return false;
}
