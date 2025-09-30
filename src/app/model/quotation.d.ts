export interface Model {
  name: string;
  category: string;
  description: string;
  quantity: null | number;
  unit: string;
  id: string | null | number;
  specificationList: { key: string; value: string }[];
}
export interface Quotation {
  title: string;
  description: string;
  items: Model[];
}
