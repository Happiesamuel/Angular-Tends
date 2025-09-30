import { Quotation } from './Quotations';

export interface Project {
  id: number;
  name: string;
  description: string;
  created: string;
  quotations: Quotation[];
  category: string;
}
