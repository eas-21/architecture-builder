export interface Project {
  id: number;
  name: string;
  location: string;
  category: string;
  status: string;
  subcategory?: string;
  client?: string;
  area?: number;
  year?: number;
  video?: string;
  description?: string;
  images?: string[];
}
