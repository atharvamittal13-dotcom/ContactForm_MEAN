import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  standalone: false,
  styleUrls: ['./faq.component.css']
})
export class FaqComponent implements OnInit {
   faqs: any[] = [];
   //faqs: { question: string; answer: string }[] = [];
   expandedIndex: number | null = null;

   toggleAnswer(index: number): void {
    this.expandedIndex = this.expandedIndex === index ? null : index;
  }

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getFaqs().subscribe({
      next: (data: any) => {
        console.log('Raw API response:', data);
        console.log('Is array?', Array.isArray(data));
        
        // Handle both array and object responses
        if (Array.isArray(data)) {
          this.faqs = data;
        } else {
          // Convert object to array
          this.faqs = Object.values(data);
          // Or if you need to preserve keys:
          // this.faqs = Object.keys(data).map(key => ({ id: key, ...data[key] }));
        }
        
        console.log('FAQs processed:', this.faqs);
      },
      error: (err) => {
        console.error('Error fetching FAQs', err);
      }
    });
  }
}