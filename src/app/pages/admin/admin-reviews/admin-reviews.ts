import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../services/data';
import { Review } from '../../../models';

@Component({
  selector: 'app-admin-reviews',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-reviews.html',
  styleUrl: './admin-reviews.css'
})
export class AdminReviewsComponent implements OnInit {
  private dataService = inject(DataService);
  reviews: Review[] = [];

  ngOnInit() {
    this.dataService.getReviews().subscribe(data => {
      this.reviews = data;
    });
  }

  deleteReview(id: string) {
    if (confirm('Delete this review?')) {
      this.dataService.deleteReview(id);
    }
  }

  getStars(rating: number) {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
