// Client testimonials and results. The section stays hidden until this list has at
// least one entry. Only add quotes you have written permission to publish.
export interface Testimonial {
  quote: string;
  name: string;          // e.g. "Jane Smith" or "Owner, retail center"
  detail?: string;       // e.g. "Leased 4,200 SF flex space in Sparks, 2026"
}

export const testimonials: Testimonial[] = [];
