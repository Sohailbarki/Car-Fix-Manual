// Vehicle Hierarchies
export interface VehicleMake {
  id: string;
  name: string;
}

export interface VehicleModel {
  id: string;
  makeId: string;
  name: string;
}

export interface VehicleYear {
  id: string;
  modelId: string;
  year: number;
}

export interface VehicleVariant {
  id: string;
  yearId: string;
  name: string;
  engine: string;
}

export interface SelectedVehicle {
  make: VehicleMake;
  model: VehicleModel;
  year: VehicleYear;
  variant: VehicleVariant;
}

// Diagnosis & Plan
export interface RepairStep {
  id: string;
  order: number;
  text: string;
  torqueNm?: string;
  safetyNote?: string;
  tools: string[];
}

export interface DiagnosisResult {
  summary: string;
  likelyCauses: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  estimatedTime: string;
  steps: RepairStep[];
  requiredParts: string[];
  manualDiagramUrl?: string; // Added field for manual image
}

// Parts
export interface PartResult {
  id: string;
  name: string;
  price: number;
  currency: string;
  vendorName: string;
  distanceKm: number;
  inStock: boolean;
  url: string;
  thumbnailUrl: string;
}

// Manuals Catalogue
export interface Manual {
  id: string;
  title: string;
  type: 'Owner\'s Manual' | 'Service Manual' | 'Wiring Diagram' | 'Parts Catalogue';
  make: string;
  model: string;
  yearRange: string;
  language: string;
  format: string;
  size: string;
  coverUrl: string;
  downloadUrl: string;
}

// Visuals
export type JobStatus = 'idle' | 'queued' | 'processing' | 'completed' | 'failed';

export interface VisualJob {
  id: string;
  status: JobStatus;
  pages?: string[]; // Changed from imageUrl to pages array
  error?: string;
}

export interface VideoJob {
  id: string;
  status: JobStatus;
  videoUrl?: string;
  progress?: number;
  error?: string;
}