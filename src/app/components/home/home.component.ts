import { Component, HostListener,  } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
 scrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // change threshold as you like
    this.scrolled = window.scrollY > 10;
  }


allTestimonials = [
  { 
    image: 'img/testimonial-1.jpg', 
    name: 'Daisy Goldstein', 
    profession: 'Software Engineer', 
    rating: 5, 
    feedback: 'Niecy at Nbpets is awesome. My anxious dog has gotten her nails trimmed twice with her. She is a real dog whisperer - by the second visit, my dog was calm and didnt make a fuss. Niecy is calm and patient and super friendly! I am so happy to have found this service.',
    expanded: false
  },
  { 
    image: 'img/testimonial-2.jpg', 
    name: 'Lucas Bodart ', 
    profession: 'Software Engineer', 
    rating: 5, 
    feedback: 'Niecy at Nbpets is awesome. My anxious dog has gotten her nails trimmed twice with her. She is a real dog whisperer - by the second visit, my dog was calm and didnt make a fuss. Niecy is calm and patient and super friendly! I am so happy to have found this service.',
    expanded: false
  },
  { 
    image: 'img/testimonial-3.jpg', 
    name: 'Nicole Arnold', 
    profession: 'Software Engineer', 
    rating: 5, 
    feedback: 'I highly recommend Nbpets. Our rescue dog wanted no part of her nail trim last month and put up quite a fight but today it went great! Neicy was amazing and is skilled at what she does. It went so much better the second time!',
    expanded: false
  },
  { 
    image: 'img/testimonial-4.jpg', 
    name: 'Ivona Jezierzanski', 
    profession: 'Marketing Specialist', 
    rating: 4, 
    feedback: 'We booked NBPets Healthcare through messenger recently, and we are very happy with our experience! Layla our 5 year old morkie is slightly anxious when it comes to getting nails trimmed. Layla felt calm throughout the experience and it was very quick! During after our visit at petsmart we noticed Layla were not trimmed properly I will be using this service again and I am very excited about the NBZ Pet Wellness App that will be released soon!',
    expanded: false
  },
  { 
    image: 'img/testimonial-5.jpg', 
    name: 'Karrie Hope', 
    profession: 'Entrepreneur', 
    rating: 5, 
    feedback: 'We would like to thank our groomer for the wonderful experience. My 8 yr oldie English Bulldogge was very nervous the first time she came. She would try to pull away and hide behind me. By the time she was done Pumpkin was able to calm down quite a bit. Today was her second visit and Pumpkin just sat there and let her cut all her paws with ease. I am so thankful for such a great experience and Pumpkin was actually glad to see her. Thank you so so much. Already booked our next appointment.',
    expanded: false
  },
  { 
    image: 'img/testimonial-6.jpg', 
    name: 'David R Ward', 
    profession: 'UI/UX Designer', 
    rating: 5, 
    feedback: 'Hi yall i had the best experience with nbpets healthcare! excellent service very convenient had my first mobile nail trimming service with niecey and the gold package in Pickering my pug dash loved his experience I have subscribed for our monthly mobile nail trimming gold package service. Definitely 5 stars',
    expanded: false
  }
];


visibleTestimonials: {
expanded: any;
  image: string;
  name: string;
  profession: string;
  rating: number;
  feedback: string;
}[] = [];
currentIndex = 0;

ngOnInit() {
  this.updateVisible();
}

updateVisible() {
  this.visibleTestimonials = this.allTestimonials.slice(this.currentIndex, this.currentIndex + 3);

  // wrap around if at end
  if (this.visibleTestimonials.length < 3) {
    this.visibleTestimonials = this.visibleTestimonials.concat(
      this.allTestimonials.slice(0, 3 - this.visibleTestimonials.length)
    );
  }
}

prev() {
  this.currentIndex = (this.currentIndex - 1 + this.allTestimonials.length) % this.allTestimonials.length;
  this.updateVisible();
}

next() {
  this.currentIndex = (this.currentIndex + 1) % this.allTestimonials.length;
  this.updateVisible();
}


billingCycle: 'monthly' | 'yearly' = 'monthly';



}
