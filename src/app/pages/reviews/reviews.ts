import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data';
import { Review } from '../../models';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css'
})
export class ReviewsComponent implements OnInit {
  private dataService = inject(DataService);

  reviews: Review[] = [];
  showForm = false;
  newReview: Partial<Review> = { name: '', rating: 5, text: '' };

  ngOnInit() {
    this.dataService.getReviews().subscribe(data => {
      this.reviews = data;
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

  submitReview() {
    if (!this.newReview.name || !this.newReview.text) {
      alert('Please fill all fields');
      return;
    }
    this.dataService.addReview(this.newReview).then(() => {
      this.newReview = { name: '', rating: 5, text: '' };
      this.showForm = false;
      alert('Review submitted!');
    });
  }

  getStars(rating: number) {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
