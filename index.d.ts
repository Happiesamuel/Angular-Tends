export default interface Pricing {
  plan: string;
  price: number;
  subs: string[];
  for: string;
  requests: number;
  requestPrice: number;
  link: string;
  popular: boolean;
  icon: string;
}
