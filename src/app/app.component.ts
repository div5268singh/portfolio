import { Component } from '@angular/core';
import { HeroComponent } from './hero/hero.component';
import { SkillsComponent } from './skills/skills.component';
import { EducationComponent } from './education/education.component';
import { ExperienceComponent } from './experience/experience.component';
import { ProjectsComponent } from './projects/projects.component';
import { PortfolioData } from './shared/portfolio-data';
import portfolioData from '../assets/portfolio-data.json';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroComponent, SkillsComponent, EducationComponent, ExperienceComponent, ProjectsComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  data: PortfolioData = portfolioData;
}
