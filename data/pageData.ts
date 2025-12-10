import { PageMetadata, ServiceCategory } from '../types';
import { PHONE_NUMBER } from '../constants';

// --- Page Metadata ---
export const homePageMetadata: PageMetadata = {
  title: `Roadrunner Email Help USA – Live Support ${PHONE_NUMBER}`,
  description: `Having Roadrunner email login, configuration, or billing issues? Get fast assistance across the USA. Call ${PHONE_NUMBER} for expert support.`,
};

export const aboutUsPageMetadata: PageMetadata = {
  title: `About RR Email Help & Support USA | ${PHONE_NUMBER}`,
  description: `Learn about RR Email Help & Support USA, an independent and trusted technical support service for Roadrunner email users nationwide. Call ${PHONE_NUMBER} for reliable assistance.`,
};

export const servicesPageMetadata: PageMetadata = {
  title: `Roadrunner Email Technical Support – Login, Setup, Billing & More | ${PHONE_NUMBER}`,
  description: `We provide expert Roadrunner email help for login errors, configuration problems, sending issues, billing, and cancellation. Call ${PHONE_NUMBER}.`,
};

export const contactPageMetadata: PageMetadata = {
  title: `Contact RR Email Help & Support USA | Get Support Now ${PHONE_NUMBER}`,
  description: `Need to contact Roadrunner Email Help & Support USA? Reach us at ${PHONE_NUMBER} or fill out our online form for any Roadrunner email issues.`,
};

export const blogIndexPageMetadata: PageMetadata = {
  title: `Roadrunner Email Help Articles & Guides | Blog | ${PHONE_NUMBER}`,
  description: `Find helpful articles and troubleshooting guides for common Roadrunner email issues. For immediate help, call ${PHONE_NUMBER}.`,
};

// --- Services Data ---
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'login-password-recovery',
    title: 'Login, Password Reset & Account Recovery',
    description: `Experiencing difficulties logging into your Roadrunner email, forgotten passwords, or locked accounts? Our experts provide quick solutions for password resets, account recovery, and resolving all login-related hurdles. We ensure secure access to your inbox without prolonged downtime.`,
    imageUrl: 'https://picsum.photos/id/1018/600/400',
  },
  {
    id: 'email-configuration',
    title: 'Email Configuration (POP3 / SMTP / IMAP)',
    description: `Need help setting up your Roadrunner email on Outlook, Apple Mail, Thunderbird, or any mobile device? We guide you through POP3, IMAP, and SMTP settings, ensuring seamless integration and optimal performance across all your platforms. Get connected effortlessly.`,
    imageUrl: 'https://picsum.photos/id/1050/600/400',
  },
  {
    id: 'sending-receiving-issues',
    title: 'Sending & Receiving Issues, Spam Filters, Delivery Errors',
    description: `Is your Roadrunner email not sending or receiving messages? Are legitimate emails landing in your spam folder, or are you encountering delivery error messages? We diagnose and fix common sending/receiving problems, fine-tune spam filters, and resolve delivery failures to keep your communication flowing.`,
    imageUrl: 'https://picsum.photos/id/1004/600/400',
  },
  {
    id: 'attachment-failures',
    title: 'Attachment Failures, Missing Emails, Inbox Problems',
    description: `Struggling with sending or opening attachments? Can't find important emails, or is your inbox behaving unusually? Our support team addresses attachment errors, helps locate missing messages, and resolves general inbox malfunctions to restore full functionality to your Roadrunner email.`,
    imageUrl: 'https://picsum.photos/id/1005/600/400',
  },
  {
    id: 'billing-renewal-payment',
    title: 'Billing, Subscription Renewal, Payment Method Issues',
    description: `Facing problems with your Roadrunner email billing, subscription renewals, or payment methods? We offer guidance and direct support to resolve billing discrepancies, update payment information, and ensure your service remains active without interruption. Hassle-free management for your account.`,
    imageUrl: 'https://picsum.photos/id/1015/600/400',
  },
  {
    id: 'account-cancellation',
    title: 'Account Cancellation Guidance',
    description: `Considering canceling your Roadrunner email account? We provide clear, step-by-step guidance on the cancellation process, helping you understand what to expect and ensuring a smooth transition if you decide to discontinue your service.`,
    imageUrl: 'https://picsum.photos/id/1020/600/400',
  },
  {
    id: 'general-technical-support',
    title: 'General Technical Support & Troubleshooting',
    description: `For any other technical issues, glitches, or general troubleshooting with your Roadrunner email that isn't covered above, our comprehensive support team is ready to assist. We tackle a wide range of problems to keep your email experience smooth and reliable.`,
    imageUrl: 'https://picsum.photos/id/1021/600/400',
  },
];
