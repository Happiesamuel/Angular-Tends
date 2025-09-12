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
// type Features = {
//   name: string;
//   value: string;
//   description: string;
// };
// export default interface Pricing {
//   id: number;
//   name: string;
//   description: string;
//   price: number;
//   billingCycleDays: number;
//   features: Features[];
// }
