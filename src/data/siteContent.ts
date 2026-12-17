export const SITE = {
  businessName: 'Deccan Relay',
  founderName: 'Arsagolla Madhava Rao',
  founderFirstName: 'Madhava',
  city: 'Hyderabad',
  audience: 'Web design and digital marketing agencies',
  audienceShort: 'agency',
  email: 'madhava.rao599@gmail.com',
  offerName: 'The Same Day Reply Fix',
  whatsappNumber: '',
  bookingHref: 'https://cal.com/dlonlineservice/upi',
} as const;

export interface ChatMessage {
  id: string;
  sender: 'lead' | 'bot';
  text: string;
  time: string;
}

export interface ChatTab {
  id: string;
  label: string;
  leadName: string;
  messages: ChatMessage[];
}

export const HERO_CHAT_TABS: ChatTab[] = [
  {
    id: 'reply',
    label: 'Instant reply',
    leadName: 'Kiran · Retail Brand',
    messages: [
      {
        id: 'r1',
        sender: 'lead',
        text: 'Hi, we just filled your website form. We need a new Shopify store.',
        time: '11:14 AM',
      },
      {
        id: 'r2',
        sender: 'bot',
        text: 'Hi Kiran, thanks for reaching out to our studio. We saw your form and would love to help with your Shopify build.',
        time: '11:15 AM',
      },
      {
        id: 'r3',
        sender: 'bot',
        text: 'Are you moving an existing store or launching a brand new catalogue?',
        time: '11:15 AM',
      },
    ],
  },
  {
    id: 'brief',
    label: 'Brief check',
    leadName: 'Sneha · Dental Group',
    messages: [
      {
        id: 'b1',
        sender: 'bot',
        text: 'Thanks for sharing your goals, Sneha. Is your main focus a new website, paid ads, or both?',
        time: '2:40 PM',
      },
      {
        id: 'b2',
        sender: 'lead',
        text: 'A full website redesign first, then local search and lead ads.',
        time: '2:42 PM',
      },
      {
        id: 'b3',
        sender: 'bot',
        text: 'Got it. I have noted both for our creative lead so we can review your current site before we speak.',
        time: '2:42 PM',
      },
    ],
  },
  {
    id: 'booking',
    label: 'Book a call',
    leadName: 'Rohan · B2B SaaS',
    messages: [
      {
        id: 'c1',
        sender: 'bot',
        text: 'Here are the open discovery call times on our calendar this week. Which slot works for you?',
        time: '4:05 PM',
      },
      {
        id: 'c2',
        sender: 'lead',
        text: 'Thursday at 4:00 PM works well.',
        time: '4:07 PM',
      },
      {
        id: 'c3',
        sender: 'bot',
        text: 'You are booked for Thursday at 4:00 PM. We have sent your calendar invite and will see you then.',
        time: '4:07 PM',
      },
    ],
  },
];

export const MARQUEE_ROW_ONE = [
  'The Same Day Reply Fix',
  'Instant WhatsApp Lead Reply',
  'Project Brief Questions',
  'Direct Calendar Booking',
  'Reply Lines Written With You',
];

export const MARQUEE_ROW_TWO = [
  'For web design and digital marketing agencies',
  'Hyderabad',
  'Runs on your WhatsApp',
];

export interface BenefitCardItem {
  id: string;
  icon: 'reply' | 'brief' | 'calendar';
  heading: string;
  description: string;
}

export const WHAT_CHANGES_CARDS: BenefitCardItem[] = [
  {
    id: 'reply',
    icon: 'reply',
    heading: 'You reply while leads are still looking',
    description:
      'Every new website form or ad inquiry gets a warm message on your WhatsApp right away, so prospects do not move on to another studio while you are busy with a build.',
  },
  {
    id: 'brief',
    icon: 'brief',
    heading: 'Your bot asks what they need first',
    description:
      'Before a call ever lands on your calendar, your WhatsApp asks clear questions about their project scope, current site, and goals in your own studio tone.',
  },
  {
    id: 'calendar',
    icon: 'calendar',
    heading: 'Your calendar fills without back-and-forth',
    description:
      'Interested prospects pick a discovery slot straight from WhatsApp. We write the reply lines with you, and you check them once before they go live.',
  },
];

export interface SampleBuildItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  notificationTitle: string;
  notificationText: string;
  whatYouGet: string;
  whatChanges: string;
}

export const SAMPLE_BUILDS: SampleBuildItem[] = [
  {
    id: 'build-1',
    image: '/images/work-1.jpg',
    alt: 'Studio coordinator smiling at a smartphone at the front desk of a web design agency in Hyderabad',
    title: 'Your form and ad leads get an instant WhatsApp hello',
    notificationTitle: 'New form lead',
    notificationText: 'WhatsApp reply sent for web redesign inquiry',
    whatYouGet:
      'A WhatsApp connection linked to your website contact forms and ad lead forms, using reply lines we write together and you approve once.',
    whatChanges:
      'Your team stays focused on active client design and development work while every incoming inquiry receives a prompt, human-sounding reply.',
  },
  {
    id: 'build-2',
    image: '/images/work-2.jpg',
    alt: 'Agency founder glancing at a smartphone beside a wooden worktable between client meetings in Hyderabad',
    title: 'Your prospects share their project brief before you meet',
    notificationTitle: 'Brief saved',
    notificationText: 'Website scope, timeline, and goals captured',
    whatYouGet:
      'A short, polite sequence of questions inside WhatsApp that asks whether the lead needs a new build, a redesign, or ongoing marketing.',
    whatChanges:
      'You step into every discovery call between builds knowing exactly what the client wants, instead of starting cold on the phone.',
  },
  {
    id: 'build-3',
    image: '/images/work-3.jpg',
    alt: 'Happy agency client walking out of a sunlit studio doorway in Hyderabad holding a smartphone',
    title: 'Your discovery calls book straight onto your calendar',
    notificationTitle: 'Call booked',
    notificationText: 'Discovery call added to your studio calendar',
    whatYouGet:
      'Direct calendar slot sharing inside the same WhatsApp thread, so a qualified prospect picks a time without waiting for manual emails.',
    whatChanges:
      'Leads turn into scheduled studio conversations the same day they reach out, with zero manual chasing from your desk.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Book your free audit call',
    description:
      'We look at how form and ad leads reach your agency today and where interested clients slip away.',
  },
  {
    number: '02',
    title: 'Get your plan',
    description:
      'You leave with a clear map of what to automate first, how the messages will sound, and a clear price for your studio.',
  },
  {
    number: '03',
    title: 'We set it up on your WhatsApp',
    description:
      'We build The Same Day Reply Fix, write the reply lines with you, let you check every word once, and switch it on.',
  },
];

export const AUDIT_CALL_OUTCOMES = [
  {
    title: 'Where you lose customers today',
    description:
      'A plain look at the gap between when a lead fills your form or ad and when your team actually reaches back.',
  },
  {
    title: 'What to automate first',
    description:
      'The exact reply flow, brief questions, and calendar handoff that fit how your agency already runs.',
  },
  {
    title: 'A clear price for your business',
    description:
      'Straightforward setup details tailored to your studio, covered openly on the call.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'who',
    question: 'Who is this for?',
    answer:
      'Deccan Relay is built for web design and digital marketing agencies in Hyderabad that get new leads from website forms or ads and want them answered while the team is busy with client builds.',
  },
  {
    id: 'cost',
    question: 'What does it cost?',
    answer:
      'It depends on your business. You get a tailored plan and a clear price on the free audit call.',
  },
  {
    id: 'setup',
    question: 'What do you set up?',
    answer:
      'We set up The Same Day Reply Fix: a WhatsApp bot that answers every new form or ad lead, asks what they need, and books a call on your calendar. We also write the reply lines with you, and you check them once before they go live.',
  },
  {
    id: 'start',
    question: 'How do we start?',
    answer:
      'Book your free 1:1 audit call. On that call, we review where leads drop off today, decide what to automate first, and set up the reply flow on your WhatsApp.',
  },
];
