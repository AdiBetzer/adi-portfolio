import { Component } from '@angular/core';
import { ExpertiseNavigationService } from '../../services/expertise-navigation.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  constructor(private expertiseNavigation: ExpertiseNavigationService) {}

  openExpertise(title: string): void {
    this.expertiseNavigation.openExpertise(title);
  }
}