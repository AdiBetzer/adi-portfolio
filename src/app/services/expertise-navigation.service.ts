import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExpertiseNavigationService {
  private openExpertiseSubject = new Subject<string>();

  openExpertise$ = this.openExpertiseSubject.asObservable();

  openExpertise(title: string): void {
    this.openExpertiseSubject.next(title);
  }
}