
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Coffee' | 'Tea' | 'Pastries' | 'Snacks';
  image: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  title: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  requests: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
