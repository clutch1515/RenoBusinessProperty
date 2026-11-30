// Client testimonials. The section stays hidden until this list has at least one
// entry. Only add quotes you have permission to publish, and keep the client's wording.
export type Audience = 'owners' | 'tenants' | 'buyers' | 'investors';

export interface Testimonial {
  quote: string;
  name: string;          // e.g. "Jane Smith" or "Owner, retail center"
  detail?: string;       // e.g. "Helix" or "Leased 4,200 SF flex space in Sparks, 2026"
  audience: Audience[];  // which pages it fits
}

export const testimonials: Testimonial[] = [
  {
    quote: 'Travis and Peter went above and beyond for us through this process, and we appreciated their consistency in communication. They were crucial in navigating some troubled waters with city departments, and we were grateful for the strategy conversations and advice. It really felt like they were buying the building with us - our concerns were their concerns. Ultimately, we ended up with a building for a good price, and we can finally have a permanent home for our business operations. Thank you guys!',
    name: 'Ken and Anya Killingsworth',
    detail: 'Helix · building purchase with Travis Hansen and Peter Larsen of DCG',
    audience: ['buyers'],
  },
];
