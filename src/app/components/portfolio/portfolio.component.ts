import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})
export class PortfolioComponent {
  activeImg: string | null = null;

  openLightbox(img: string) { this.activeImg = img; }
  closeLightbox() { this.activeImg = null; }

  items = [
    { category: 'פיתוח אזורי',                          img: 'images/1.jpeg' },
    { category: 'חברה ערבית',                            img: 'images/2.jpeg' },
    { category: 'בית הנשיא',                             img: 'images/3.jpeg' },
    { category: 'מפגשי קהילות נשים',                    img: 'images/4.jpeg' },
    { category: 'הרצאות וסדנאות',                       img: 'images/5.jpeg' },
    { category: 'קהילת נשים בדואיות',                   img: 'images/6.jpeg' },
    { category: 'קהילות שכונתיות',                      img: 'images/7.jpeg' },
    { category: 'מעגל נשים אחרי חופשת לידה',            img: 'images/8.jpeg' },
    { category: 'קהילת נשים בדואיות מנהיגות',           img: 'images/9.jpeg' },
    { category: 'הרצאות וסדנאות',                       img: 'images/10.jpeg' },
    { category: 'מיזם קהילתי מאמאליגה',                 img: 'images/11.jpeg', contain: true  },
    { category: 'קהילת נשות עסקים',                     img: 'images/12.jpeg' },
    { category: 'קהילה שכונתית',                        img: 'images/13.jpeg' },
    { category: 'פיתוח קהילות נשים בדואיות',            img: 'images/14.jpeg' },
    { category: 'הרצאות וסדנאות',                       img: 'images/15.jpeg' },
    { category: 'הרצאות וסדנאות',                       img: 'images/16.jpeg' },
    { category: 'הרצאות וסדנאות',                       img: 'images/17.jpeg' },
  ];
}
