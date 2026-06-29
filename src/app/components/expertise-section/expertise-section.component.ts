import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ExpertiseNavigationService } from '../../services/expertise-navigation.service';

interface ExpertiseImage {
  src: string;
  alt: string;
}

interface ExpertiseItem {
  title: string;
  shortText: string;
  description: string;
  descriptionAfterLink?: string;
  linkLabel?: string;
  linkUrl?: string;
  images: ExpertiseImage[];
}

@Component({
  selector: 'app-expertise-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expertise-section.component.html',
  styleUrls: ['./expertise-section.component.scss']
})
export class ExpertiseSectionComponent implements OnDestroy {
  selectedItem: ExpertiseItem | null = null;
  activeImg: string | null = null;

  flippingIndex: number | null = null;
  isDetailOpen = false;
  isOpeningDetail = false;

  transitionItem: ExpertiseItem | null = null;
  transitionIndex: number | null = null;
  isTransitionGrowing = false;

  transitionCardStyle: { [key: string]: string } = {};

  private openExpertiseSubscription: Subscription;

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private expertiseNavigation: ExpertiseNavigationService
  ) {
    this.openExpertiseSubscription = this.expertiseNavigation.openExpertise$
      .subscribe((title) => {
        this.openDetailByTitle(title);
      });
  }

  expertiseItems: ExpertiseItem[] = [
    {
      title: 'ליווי צוותים מקצועיים',
      shortText: 'בניית תהליכי עבודה, חיבור בין בעלי תפקידים והובלת צוותים לתוצאה משותפת.',
      description:
        'תמיכה וליווי מקצועי לבעלי תפקידים ברשויות המקומיות בפיתוח מענים חדשניים בתחומי חברה וקהילה. סיוע בתכנון תהליכים אסטרטגיים, הצבת מטרות ויעדים מדידים וכן ליווי בביצוע והטמעה.',
      images: [
        {
          src: 'images/1.jpeg',
          alt: 'ליווי צוותים מקצועיים'
        },
        {
          src: 'images/10.jpeg',
          alt: 'ליווי צוותים מקצועיים'
        }
      ]
    },
    {
      title: 'פרוייקטורית להטמעת תהליכים',
      shortText: 'תרגום חזון ותוכנית עבודה לתהליך מעשי, מסודר ובר־ביצוע בתוך הארגון.',
      description:
        'הובלת אתגר אירגוני משמעותי וניהולו מקצה לקצה. הובלת תהליך ההוצאה לפועל כולל הובלת שותפויות, תיאומים, קשר מול ספקים וכיוצא בזאת.',
      images: [
        {
          src: 'images/3.jpeg',
          alt: 'פרוייקטורית להטמעת תהליכים'
        },
        {
          src: 'images/17.jpeg',
          alt: 'פרוייקטורית להטמעת תהליכים'
        }
      ]
    },
    {
      title: 'פיתוח תוכן',
      shortText: 'פיתוח ידע, סדנאות, מערכי הדרכה וכלים מקצועיים שמותאמים לקהל היעד.',
      description:
        'מומחיות בפיתוח תכנים בעולם השירות הציבורי, הנגשת מידעים מורכבים וסבוכים לעולם הצעירים במתודות מגוונות ויצירתיות וכן פיתוח חומרי הדרכה מותאמים אישית כולל אפשרות לחניכה וליווי של צוותי הדרכה.',
      images: [
        {
          src: 'images/5.jpeg',
          alt: 'פיתוח תוכן'
        },
        {
          src: 'images/19.jpeg',
          alt: 'פיתוח תוכן'
        }
      ]
    },
    {
      title: 'יזמות חברתית',
      shortText: 'פיתוח רעיונות חדשים, פיילוטים קהילתיים ומודלים שמחברים בין אנשים.',
      description:
        'למידה מעשייה בשטח וחיבור של רעיונות חדשניים אל המערכות הציבוריות. מוזמנים לעקוב אחר הקהילה שלי בפייסבוק: ',
      linkLabel: 'קהילה בעיר הגדולה',
      linkUrl: 'https://www.facebook.com/groups/1811690446162170',
      descriptionAfterLink:
        ' בה אני מתעסקת באתגר של פיתוח והעמקה של קשרים חברתיים בין תושבים ונשים שגרים בשכנות בערים הגדולות. וכן בשאלה כיצד נכון לחבר אותם בינם לבין עצמם ובינם לעיר במטרה לעודד בריאות, חוסן, שייכות וחיבור לעיר בה הם גרים.',
      images: [
        {
          src: 'images/8.jpeg',
          alt: 'יזמות חברתית'
        },
        {
          src: 'images/13.jpeg',
          alt: 'יזמות חברתית'
        }
      ]
    },
    {
      title: 'עבודה עם חברה בדואית',
      shortText: 'היכרות עם מאפיינים קהילתיים, תרבותיים ומערכתיים בעבודה עם החברה הבדואית.',
      description:
        'כבר שנים רבות שאני זוכה לעבוד עם ולצד החברה הבדואית בישראל, העבודה רבה ויש אתגרים רבים לפצח. לאחר שנים של למידה וקידום מהלכים רבים ביחד, אני גאה ושמחה לקחת חלק בהובלת תהליכים המקדמים את הבדואים לעבר השתלבות ומיצוי הפוטנציאל הגדול בתוך החברה הישראלית.',
      images: [
        {
          src: 'images/2.jpeg',
          alt: 'עבודה עם החברה הבדואית'
        },
        {
          src: 'images/9.jpeg',
          alt: 'עבודה עם החברה הבדואית'
        }
      ]
    }
  ];

  onCardClick(item: ExpertiseItem, index: number, cardElement: HTMLElement): void {
    if (this.isOpeningDetail || this.selectedItem) {
      return;
    }

    this.isOpeningDetail = true;
    this.transitionItem = item;
    this.transitionIndex = index;
    this.isTransitionGrowing = false;

    const cardRect = cardElement.getBoundingClientRect();
    const sectionRect = this.elementRef.nativeElement
      .querySelector('.expertise-body')
      ?.getBoundingClientRect();

    if (!sectionRect) {
      return;
    }

    this.transitionCardStyle = {
      top: `${cardRect.top}px`,
      left: `${cardRect.left}px`,
      width: `${cardRect.width}px`,
      height: `${cardRect.height}px`
    };

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        this.isTransitionGrowing = true;

        this.transitionCardStyle = {
          top: `${sectionRect.top}px`,
          left: `${sectionRect.left}px`,
          width: `${sectionRect.width}px`,
          height: `${Math.max(sectionRect.height, 520)}px`
        };
      });
    });

    window.setTimeout(() => {
      this.selectedItem = item;
      this.isDetailOpen = false;

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          this.isDetailOpen = true;
          this.transitionItem = null;
          this.transitionIndex = null;
          this.isOpeningDetail = false;
          this.isTransitionGrowing = false;
          this.scrollDetailCardToCenter();
        });
      });
    }, 720);
  }

  openLightbox(img: string): void {
    this.activeImg = img;
  }

  closeLightbox(): void {
    this.activeImg = null;
  }

  private scrollDetailCardToCenter(): void {
    const detailCard = this.elementRef.nativeElement.querySelector('.expertise-detail');

    if (!detailCard) {
      return;
    }

    detailCard.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest'
    });
  }

  openDetailByTitle(title: string): void {
    const item = this.expertiseItems.find((expertiseItem) => expertiseItem.title === title);

    if (!item) {
      return;
    }

    this.transitionItem = null;
    this.transitionIndex = null;
    this.isOpeningDetail = false;
    this.isTransitionGrowing = false;

    this.selectedItem = item;
    this.isDetailOpen = false;

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        this.isDetailOpen = true;
        this.scrollDetailCardToCenter();
      });
    });
  }

  closeDetail(): void {
    this.isDetailOpen = false;
    this.flippingIndex = null;
    this.activeImg = null;

    window.setTimeout(() => {
      this.selectedItem = null;
    }, 320);
  }

  trackByTitle(index: number, item: ExpertiseItem): string {
    return item.title;
  }

  ngOnDestroy(): void {
    this.openExpertiseSubscription.unsubscribe();
  }
}