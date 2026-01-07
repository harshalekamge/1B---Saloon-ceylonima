
export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  category: 'Hair' | 'Skin' | 'Makeup' | 'Packages';
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}
