import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonalInfo } from '../shared/portfolio-data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  @Input() info!: PersonalInfo;

  get phoneDisplay(): string {
    return `${this.info.phoneParts[0]} ${this.info.phoneParts[1]}`;
  }

  get phoneHref(): string {
    return `tel:${this.info.phoneParts.join('')}`;
  }

  get emailDisplay(): string {
    return `${this.info.emailParts[0]} @ ${this.info.emailParts[1]}`;
  }

  get emailHref(): string {
    return `mailto:${this.info.emailParts.join('@')}`;
  }
}
