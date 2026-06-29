import { Component } from '@angular/core';
import { NavbarComponent }   from './components/navbar/navbar.component';
import { HeroComponent }     from './components/hero/hero.component';
import { AboutComponent }    from './components/about/about.component';
import { PortfolioComponent} from './components/portfolio/portfolio.component';
import { ContactComponent }  from './components/contact/contact.component';
import { FooterComponent }   from './components/footer/footer.component';
import { ExpertiseSectionComponent } from "./components/expertise-section/expertise-section.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    PortfolioComponent,
    ContactComponent,
    FooterComponent,
    ExpertiseSectionComponent
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {}
