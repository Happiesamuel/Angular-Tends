import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  standalone: false,
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css',
})
export class FaqComponent {
  faqs: { type: string; question: string; answer: string }[] = [
    {
      type: 'General',
      question: 'What is TenderBill?',
      answer:
        'TenderBill is an e-Quote/Pricing platform designed to help contractors get accurate financial bids and price quotes for supplies needed to win projects. It also allows organizations to post tenders for their bidding process.',
    },
    {
      type: 'General',
      question: 'Who can use TenderBill?',
      answer:
        'The platform is primarily for contractors, individuals and others.',
    },
    {
      type: 'Accounts',
      question: 'How do I register on TenderBill?',
      answer:
        "To register, you'll need to provide your account details. A confirmation email will be sent to you with your username and password. You must click the link in this email to confirm your registration and then log in with the provided credentials.",
    },
    {
      type: 'Accounts',
      question: 'What if I forget my password?',
      answer:
        'If you forget your password, you can retrieve or reset it by entering your username and answering a security question. If you get the security answer wrong, your password will be sent to your registered email address.',
    },
    {
      type: 'Accounts',
      question: 'What if I forget my password?',
      answer:
        'If you forget your password, you can retrieve or reset it by entering your username and answering a security question. If you get the security answer wrong, your password will be sent to your registered email address.',
    },
    {
      type: 'Accounts',
      question: 'Is my account secure?',
      answer:
        'Yes, for your security, every user account is protected by a 2-step verification process to ensure your information is isolated and secure from other users.',
    },
    {
      type: 'Pricing',
      question: 'What are the membership plans?',
      answer:
        'TenderBill offers flexible billing options with monthly, quarterly, and annual membership plans. Each plan comes with different features, and members can also request additional quotes at a discounted rate.',
    },
  ];

  activeButton: string = 'General';
  openIndex: number | null = 0;
  displayedFaq: { type: string; question: string; answer: string }[] =
    this.faqs.filter((faq) => faq.type === 'General');

  buttons: string[] = ['General', 'Accounts', 'Pricing'];

  toggle(i: number) {
    this.openIndex = this.openIndex === i ? null : i;
  }

  handleClick(button: string) {
    this.openIndex = 0;
    if (button === 'Pricing') {
      this.activeButton = 'Pricing';
      this.displayedFaq = this.faqs.filter((faq) => faq.type === 'Pricing');
    } else if (button === 'Accounts') {
      this.activeButton = 'Accounts';
      this.displayedFaq = this.faqs.filter((faq) => faq.type === 'Accounts');
    } else {
      this.activeButton = 'General';
      this.displayedFaq = this.faqs.filter((faq) => faq.type === 'General');
    }
  }
}
