import { SubscriptionPlan } from '../types/user';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Starter Free',
    priceLabel: '$0',
    billingCycle: 'forever',
    monthlyEquivalent: '$0 / month',
    description: 'Core workout tracking, basic meal logging & community feed.',
    features: [
      'Curated workout library',
      'Basic activity & step tracking',
      '3 AI Coach prompts per day',
      'Community feed & public challenges',
    ],
  },
  {
    id: 'premium_annual',
    name: 'VITALFIT Pro Annual',
    badge: 'BEST VALUE • SAVE 45%',
    priceLabel: '$79.99',
    billingCycle: 'per year',
    monthlyEquivalent: '$6.67 / month',
    description: 'Full AI coaching memory, adaptive training splits & AI meal vision.',
    features: [
      'Unlimited contextual AI Fitness Coach',
      'Dynamic personalised workout plans & overload',
      'AI Meal Scanner with macro editing',
      'Advanced recovery & progress analytics',
      'Unlimited group & custom challenges',
    ],
  },
];

