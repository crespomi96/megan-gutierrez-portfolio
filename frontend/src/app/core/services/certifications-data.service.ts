import { Injectable, signal } from '@angular/core';
import { CERTIFICATIONS } from '../data/certifications.data';

@Injectable({ providedIn: 'root' })
export class CertificationsDataService {
  readonly certifications = signal(CERTIFICATIONS).asReadonly();
}
