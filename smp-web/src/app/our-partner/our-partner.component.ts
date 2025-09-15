import { Component } from '@angular/core';

@Component({
  selector: 'app-our-partner',
  standalone: false,
  templateUrl: './our-partner.component.html',
  styleUrl: './our-partner.component.scss'
})
export class OurPartnerComponent {
 ourPartner = [
    { imageUrl: 'aishwaryamgroceries.jpeg'  },
    { imageUrl: 'edenfresh.jpeg' },
    { imageUrl: 'ponnalagitraders.jpeg' },
    { imageUrl: 'thondikaruvadu.jpeg' },
    { imageUrl: 'skenterprises.jpeg' },

  ];

  visibleImages:any;
  currentIndex = 0;
  imagesPerSlide = 1;

  ngOnInit(): void {
    this.updateVisibleImages();
  }

  updateVisibleImages(): void {
    const start = this.currentIndex;
    const end = this.currentIndex + this.imagesPerSlide;
    this.visibleImages = this.ourPartner.slice(start, end);
  }

  nextSlide(): void {
    this.currentIndex += this.imagesPerSlide;
    if (this.currentIndex >= this.ourPartner.length) {
      this.currentIndex = 0; // Loop back to the start
    }
    this.updateVisibleImages();
  }

  prevSlide(): void {
    this.currentIndex -= this.imagesPerSlide;
    if (this.currentIndex < 0) {
      this.currentIndex = this.ourPartner.length - this.imagesPerSlide; // Loop to the end
    }
    this.updateVisibleImages();
  }




}
