import { Injectable, signal } from '@angular/core';

export interface Certification {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
}

const CERTIFICATIONS: readonly Certification[] = [];

@Injectable({ providedIn: 'root' })
export class CertificationsDataService {
  readonly certifications = signal(CERTIFICATIONS).asReadonly();
}
