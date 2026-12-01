
import { Service, Testimonial } from './types';

export const SERVICES: Service[] = [
  // HAIR SERVICES
  {
    id: 'h1',
    name: 'Haircut & Styling',
    description: 'Bespoke cutting and signature blow-styling for a redefined silhouette.',
    price: 'LKR 4,500+',
    duration: '60 min',
    category: 'Hair',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'h2',
    name: 'Artisanal Hair Coloring',
    description: 'Advanced techniques from hand-painted balayage to full transformations.',
    price: 'LKR 12,000+',
    duration: '120 min',
    category: 'Hair',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'h3',
    name: 'Keratin / Smoothening',
    description: 'Protein-rich therapy for long-lasting, mirror-like smoothness and shine.',
    price: 'LKR 25,000+',
    duration: '150 min',
    category: 'Hair',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'h4',
    name: 'Luxury Hair Treatments',
    description: 'Deep conditioning and scalp revitalization using rare botanical extracts.',
    price: 'LKR 6,500+',
    duration: '45 min',
    category: 'Hair',
    image: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=800'
  },
  // SKIN & FACIAL CARE
  {
    id: 's1',
    name: 'Deep Cleansing Facial',
    description: 'A purifying ritual to extract impurities and balance your skin’s natural oils.',
    price: 'LKR 7,500',
    duration: '60 min',
    category: 'Skin',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    name: 'Glow & Anti-Aging Facial',
    description: 'Targeted hydration and collagen therapy for an immediate luminous lift.',
    price: 'LKR 12,500',
    duration: '90 min',
    category: 'Skin',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's3',
    name: 'Acne Defense Treatment',
    description: 'Soothing clinical-grade facials designed to clear and prevent future breakouts.',
    price: 'LKR 9,500',
    duration: '75 min',
    category: 'Skin',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800'
  },
  // MAKEUP SERVICES
  {
    id: 'm1',
    name: 'Sophisticated Party Makeup',
    description: 'Elegant evening looks tailored for your most prestigious high-society events.',
    price: 'LKR 12,000',
    duration: '60 min',
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'm2',
    name: 'Bridal Artistry',
    description: 'High-definition, long-wear makeup designed for the timeless bridal glow.',
    price: 'LKR 45,000+',
    duration: '90 min',
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1594465919760-441fe5908ab0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'm3',
    name: 'Photoshoot Makeup',
    description: 'Editorial-grade makeup specifically crafted for studio and outdoor lighting.',
    price: 'LKR 15,000',
    duration: '75 min',
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&q=80&w=800'
  },
  // GROOMING & PACKAGES
  {
    id: 'p1',
    name: 'Bridal Grooming Suite',
    description: 'Comprehensive pre-wedding care including skin, hair, and nail rituals.',
    price: 'LKR 95,000+',
    duration: 'Multiple Days',
    category: 'Packages',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    name: 'Special Occasion Ritual',
    description: 'The ultimate preparation package for any major milestone celebration.',
    price: 'LKR 35,000+',
    duration: '3 hours',
    category: 'Packages',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Elena Richardson",
    role: "Lifestyle Blogger",
    content: "The attention to detail at Ceylonima is unparalleled. I've never felt more pampered.",
    rating: 5,
    image: "https://picsum.photos/seed/user1/100/100"
  },
  {
    id: 2,
    name: "Jameson Blake",
    role: "Executive",
    content: "A masterclass in luxury. The scalp massage during the wash is life-changing.",
    rating: 5,
    image: "https://picsum.photos/seed/user2/100/100"
  }
];
