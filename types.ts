export enum EncryptionStatus {
  LOCKED = 'LOCKED',
  VOTING = 'VOTING',
  UNLOCKED = 'UNLOCKED'
}

export interface Artifact {
  id: string;
  name: string;
  location: string;
  description: string;
  threatLevel: 'CRITICAL' | 'HIGH' | 'MODERATE';
  scanDate: string;
  pointCount: number; // In millions
  encryptionStatus: EncryptionStatus;
  zkProofHash: string;
  arweaveTxId: string;
  thumbnailUrl: string; // Placeholder or generated
  uploaderId: string; // Anonymized
}

export interface Proposal {
  id: string;
  artifactId: string;
  artifactName: string;
  votesFor: number;
  votesAgainst: number;
  deadline: string;
  reason: string;
}

export interface UploadState {
  file: File | null;
  analyzing: boolean;
  analysisResult: string | null;
  generatingZKP: boolean;
  zkpProgress: number;
  uploadingToArweave: boolean;
  uploadProgress: number;
  completed: boolean;
}