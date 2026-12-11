import type { FaqItem } from '../schemas/faq.schema';

// Static content until the CMS/API serves FAQs. Shape matches FaqItemSchema.
export const HYBRID_FAQS: FaqItem[] = [
  {
    id: 'backup-hours',
    question: 'How many hours of backup will I get?',
    answer:
      'It depends on battery size and what you run. Fans, lights, a fridge and a Wi-Fi router draw little power and can usually be covered through a typical evening cut. Overnight backup or heavier loads need a larger battery. Our engineer calculates it from your appliance list and confirms it after the site visit.',
  },
  {
    id: 'ac-pump',
    question: 'Can a hybrid system run my AC or water pump?',
    answer:
      'It can, but it needs a much larger inverter and battery, which raises the cost significantly. Most homes back up essentials only and leave AC and pumps on the grid. We quote both ways so you can see the difference.',
  },
  {
    id: 'subsidy',
    question: 'Does the ₹78,000 PM Surya Ghar subsidy apply to hybrid systems?',
    answer:
      'The subsidy is calculated on the solar capacity, not the battery. Grid-connected systems using approved panels can qualify, and Flarize files the claim for you. We confirm eligibility for your specific design before you pay anything.',
  },
  {
    id: 'net-metering',
    question: 'Does KSEB allow net metering with a hybrid system?',
    answer:
      'A grid-connected hybrid system can export surplus under net metering, subject to KSEB approval and local transformer capacity. Where export capacity in your area is limited, we tell you upfront and explain how a battery lets you use more of your own solar instead.',
  },
  {
    id: 'upgrade',
    question: 'Can I upgrade my existing on-grid system to hybrid?',
    answer:
      'Usually, yes. In most homes we keep the panels, replace the on-grid inverter with a hybrid inverter and add a battery. Our engineer checks your existing equipment and wiring before quoting.',
  },
  {
    id: 'battery-life',
    question: 'How long does a lithium battery last?',
    answer:
      'The lithium batteries we fit are rated for thousands of charge cycles. Warranty terms depend on the brand and are written into your quote, registered in your name, and backed by Flarize support.',
  },
  {
    id: 'worth-it',
    question: 'Is hybrid worth it compared with on-grid?',
    answer:
      'If power cuts are rare and nothing critical needs backup, on-grid usually gives the better return and we will say so. Hybrid is worth it when frequent cuts, work from home or essential loads make backup valuable to you.',
  },
  {
    id: 'install-time',
    question: 'How long does installation take?',
    answer:
      'Installation is typically completed in 3–7 days once you confirm, using the nearest certified installer for your pincode. KSEB approvals run alongside and Flarize handles them.',
  },
  {
    id: 'after-install',
    question: 'What happens after installation?',
    answer:
      'You get the monitoring app, an Energy Loss Guarantee and three layers of support: WhatsApp first, remote troubleshooting, and an on-site technician when needed. Your first year of Solar Care is free.',
  },
];
