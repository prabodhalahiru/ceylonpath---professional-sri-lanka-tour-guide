
import React from 'react';
import { TourPackage, Vehicle, Review } from './types';

export const GUIDE_INFO = {
  name: "Sunil Perera",
  experience: "12+ Years",
  languages: ["English", "German", "Sinhala"],
  license: "SLTDA Licensed National Tour Guide #10245",
  whatsapp: "+94767783172",
  email: "sunil.tours@ceylonpath.lk",
  bio: "Passionate about sharing the hidden gems of my beautiful island. Specialized in wildlife, cultural heritage, and customized multi-day expeditions across Sri Lanka.",
  photo: "https://i.postimg.cc/L8V3WVsH/nano-banana-removed.png"
};

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "cultural-triangle",
    name: "Cultural Triangle Discovery",
    duration: "4 Days / 3 Nights",
    destinations: ["Anuradhapura", "Sigiriya", "Dambulla", "Polonnaruwa"],
    price: "From $350",
    included: ["Licensed Guide", "A/C Vehicle", "Entrance Fees", "Daily Breakfast"],
    image: "https://cdn.pixabay.com/photo/2013/10/08/19/01/ancient-192816_1280.jpg",
    description: "Journey through the ancient heart of Sri Lanka. Witness majestic ruins, climb the Lion Rock, and explore thousand-year-old temples."
  },
  {
    id: "wild-southern",
    name: "Wild Safari & Southern Coast",
    duration: "6 Days / 5 Nights",
    destinations: ["Yala National Park", "Mirissa", "Galle Fort", "Udawalawe"],
    price: "From $550",
    included: ["Jeep Safaris", "Guide Service", "Beachfront Stays", "Whale Watching"],
    image: "https://cdn.pixabay.com/photo/2020/12/07/16/37/deer-5812306_1280.jpg",
    description: "Spot leopards and elephants in the wild, then unwind on the golden beaches of Mirissa and explore the colonial charm of Galle."
  },
  {
    id: "hill-country",
    name: "Misty Mountains & Tea Trails",
    duration: "3 Days / 2 Nights",
    destinations: ["Kandy", "Nuwara Eliya", "Ella"],
    price: "From $280",
    included: ["Scenic Train Ride", "Tea Factory Visit", "City Tours", "Hotel Transfers"],
    image: "https://cdn.pixabay.com/photo/2020/09/11/17/51/landscape-5563801_960_720.jpg",
    description: "Breathe in the fresh mountain air. Ride the world's most scenic train, visit sprawling tea estates, and witness breathtaking waterfalls."
  }
];

export const VEHICLES: Vehicle[] = [
  {
    id: "luxury-car",
    type: "Luxury Sedan",
    capacity: "1-3 Passengers",
    features: ["Fully Air Conditioned", "Complimentary WiFi", "Large Trunk Space", "Bottled Water"],
    image: "https://cdn.pixabay.com/photo/2016/11/18/12/51/alloy-1834272_1280.jpg"
  },
  {
    id: "premium-van",
    type: "Premium Van",
    capacity: "4-7 Passengers",
    features: ["Dual A/C", "Reclining Seats", "Fast Charging Ports", "Cool Box"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEsYZgtZFHfeNgXMbFfR0OekL_yyw4ZvGimA&s"
  },
  {
    id: "mini-coach",
    type: "Mini Coach",
    capacity: "8-15 Passengers",
    features: ["Onboard Entertainment", "Experienced Driver", "Ample Legroom", "Roof Luggage Rack"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREja4MZQWkFguNTMYlaMCWfxeQuYDq1L6jug&s"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    country: "United Kingdom",
    rating: 5,
    comment: "Sunil was incredible! He knows everything about Sri Lankan history. The Sigiriya tour was a highlight of our life.",
    date: "Feb 2024"
  },
  {
    id: "2",
    name: "Hans Muller",
    country: "Germany",
    rating: 5,
    comment: "Pünktlich, professionell und sehr freundlich. Die Safari im Yala Nationalpark war atemberaubend.",
    date: "Jan 2024"
  }
];

export const GALLERY_IMAGES = [
  "https://cdn.pixabay.com/photo/2022/01/31/14/03/dance-6983551_1280.jpg",
  "https://cdn.pixabay.com/photo/2022/07/11/08/44/tower-7314495_1280.jpg",
  "https://cdn.pixabay.com/photo/2017/09/07/17/27/sri-lanka-2726045_960_720.jpg",
  "https://cdn.pixabay.com/photo/2019/03/09/07/50/sri-lankan-elephant-4043775_1280.jpg",
  "https://cdn.pixabay.com/photo/2013/10/08/19/00/ancient-192812_960_720.jpg",
  "https://cdn.pixabay.com/photo/2019/02/28/21/09/train-4026825_960_720.jpg"
];
