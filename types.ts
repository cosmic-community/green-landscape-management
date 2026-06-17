// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Image/file metafield shape
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Service object
export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    name?: string;
    description?: string;
    featured_image?: CosmicImage;
    starting_price?: string;
    featured?: boolean;
  };
}

// Project object
export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    title?: string;
    description?: string;
    location?: string;
    before_image?: CosmicImage;
    after_image?: CosmicImage;
    gallery?: CosmicImage[];
    related_service?: Service;
  };
}

// Testimonial object
export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    client_name?: string;
    location?: string;
    quote?: string;
    rating?: number;
  };
}

// API response type
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isService(obj: CosmicObject): obj is Service {
  return obj.type === 'services';
}

export function isProject(obj: CosmicObject): obj is Project {
  return obj.type === 'projects';
}

export function isTestimonial(obj: CosmicObject): obj is Testimonial {
  return obj.type === 'testimonials';
}