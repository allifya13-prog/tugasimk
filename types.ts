export enum UserRole {
  Dosen = 'Dosen',
  Mahasiswa = 'Mahasiswa',
  Pegawai = 'Pegawai',
}

export enum Urgency {
  Low = 'Rendah',
  Medium = 'Sedang',
  High = 'Tinggi',
}

export enum Category {
  Plumbing = 'Perpipaan',
  Electrical = 'Kelistrikan',
  Furniture = 'Perabotan',
  Cleanliness = 'Kebersihan',
  IT = 'IT & Jaringan',
  Other = 'Lainnya',
}

export enum Status {
  Received = 'Diterima',
  InProgress = 'Diproses',
  Completed = 'Selesai',
}

export interface Report {
  id: string;
  reporterName: string;
  reporterId: string; // NIP/NIM
  reporterRole: UserRole;
  location: string;
  category: Category;
  description: string;
  urgency: Urgency;
  status: Status;
  photo?: string; // base64 string
  photoMimeType?: string;
  timestamp: string;
  history: {
    status: Status;
    timestamp: string;
  }[];
}

export interface AiAnalysis {
  summary: string;
  suggestedPriority: 'Rendah' | 'Sedang' | 'Tinggi' | 'Kritis';
  confirmationMessage: string;
}