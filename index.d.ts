type Features = {
  name: string;
  value: string | number;
  description: string;
};
export default interface SubscriptionPlans {
  id: number;
  name: string;
  description: string;
  price: number;
  billingCycleDays: number;
  features: Features[];
}
