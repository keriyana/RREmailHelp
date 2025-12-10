import { NavItem } from './types';

export const PHONE_NUMBER = '+1 (760)-284-5760';
export const APP_NAME = 'RR Email Help & Support USA';
export const BUSINESS_EMAIL = 'support@rremailhelp.com';
export const BUSINESS_ADDRESS = '123 Support Lane, Anytown, USA 90210'; // Placeholder

export const NAV_ITEMS: NavItem[] = [
  { name: 'Home', href: '/home' },
  { name: 'About Us', href: '/about-us' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact Us', href: '/contact' },
];

export const SERVICE_ISSUE_TYPES = [
  'Login Issues',
  'Password Reset',
  'Account Recovery',
  'Email Configuration',
  'Sending/Receiving Mail Problems',
  'Spam/Junk Filtering Issues',
  'Attachment Failures',
  'Billing, Renewal, Payment Errors',
  'Account Cancellation',
  'General Technical Support',
  'Other',
];

export const SOCIAL_SHARE_LINKS = {
  facebook: (url: string, title: string) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}`,
  twitter: (url: string, title: string) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  linkedin: (url: string, title: string) => `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
};
