import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services = [
    {
      number: '01',
      title: 'ייעוץ אסטרטגי לרשויות',
      description: 'מלווה רשויות מקומיות מאבחון המצב הקהילתי, דרך בניית תכנית עבודה מותאמת ועד ליישום והטמעה בפועל.'
    },
    {
      number: '02',
      title: 'הרצאות וסדנאות',
      description: 'העוסקות ביזמות חברתית, פיתוח קהילות, והשפעה קהילתית משולבת—Top Down ו- Bottom Up. הסדנאות שלי מעניקות כלים פרקטיים לחשיבה ולפעולה שמייצרת שינוי עמוק בקהילה.'
    },
    {
      number: '03',
      title: 'פיתוח והנחיה של קהילות נשים',
      description: 'יצירת מערכי תוכן מקצועיים ו/או אישיים, ליווי, הנחיה והדרכה. רישות הנשים וחיבורן לנקודות השפעה בחברה הישראלית.'
    },
  ];
}
