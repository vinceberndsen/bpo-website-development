/**
 * English source dictionary (British English). This file defines the shape every other language
 * must match before it can be registered in get-dictionary.ts.
 * Brand messaging (descriptor, taglines, hero, CTAs) comes from lib/config/company.ts.
 *
 * Content rules for the candidate concept: no specific vacancies, employers, salaries, licences,
 * placement numbers or testimonials unless the founder supplies verified details.
 * Founder-confirmed: candidates are never charged; employers are invoiced (entity not named
 * publicly); relocation support for many roles, typically flights + first month in a hotel,
 * terms per vacancy; candidate data kept max 24 months; optional post-placement follow-up.
 */
import { brandMessaging, company } from '@/lib/config/company'

const brand = brandMessaging.en

const relocationNote =
  'For many roles, relocation support is available, typically covering flights and the first month in a hotel. Terms vary by employer and vacancy and are confirmed before you commit.'

const vacancyNote = `Opportunities depend on current employer vacancies. Salary, contract and working model are set by the hiring employer and shared per vacancy. ${relocationNote}`

const noFeeNote = 'Relavique never charges candidates. Our services are paid for by the employers we work with.'

export const en = {
  brand,

  /** Closing call to action on inner pages. */
  closingCta: {
    title: 'Ready to explore a career in Greece?',
    body: 'Tell us about your languages, experience and preferences. We will be in touch when relevant existing vacancies come up.',
  },

  meta: {
    siteDescription: brand.metaDescription,
    home: {
      title: `${company.name} | Careers in Greece for Multilingual Professionals`,
      description: brand.metaDescription,
    },
    services: {
      title: 'Opportunities',
      description:
        'The kinds of roles multilingual professionals can find in Athens and across Greece: customer service, support, back office, technical support, sales support and customer success.',
    },
    howItWorks: {
      title: 'How it works',
      description:
        'From registering your interest to arriving in Greece: how Relavique matches you with existing vacancies and points you to practical help for moving.',
    },
    markets: {
      title: 'Languages and countries',
      description:
        'Relavique works with Dutch, German, Norwegian, Turkish, Hebrew and English speakers from the Netherlands, Belgium, Germany, Switzerland, Austria, Norway and beyond. Other languages on request.',
    },
    about: {
      title: `About ${company.name}`,
      description: `${company.name} is a Greece-based career and relocation brand in preparation, helping multilingual professionals find work and build a life in Greece.`,
    },
    careers: {
      title: 'Register your interest',
      description:
        'Register your interest in existing jobs in Athens and across Greece. Share your languages, experience and preferences, and we will match you with relevant vacancies.',
    },
    contact: {
      title: 'Contact',
      description:
        'Contact Relavique as a candidate interested in working in Greece, or as an employer with real vacancies for multilingual professionals.',
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you are looking for does not exist.',
    },
  },

  common: {
    skipToContent: 'Skip to main content',
    discussYourTeam: brand.primaryCta,
    menuCandidates: 'For new employees',
    menuEmployers: 'For employers',
    exploreExpertise: brand.secondaryCta,
    seeHowItWorks: 'See how it works',
    homeLabel: `${company.name} — home`,
    learnMore: 'Learn more',
    viewService: 'View opportunities',
    allServices: 'All opportunities',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    selectLanguage: 'Select website language',
    stepLabel: 'Step',
    backToHome: 'Back to home',
  },

  nav: {
    services: 'Opportunities',
    howItWorks: 'How it works',
    markets: 'Languages',
    about: 'About',
    careers: 'Register',
    contact: 'Contact',
  },

  footer: {
    proposition:
      'Relavique helps Dutch-, German-, Norwegian-, Turkish-, Hebrew- and English-speaking professionals find existing jobs in Athens and across Greece, and understand what it takes to build a life there.',
    statusNote: `${company.name} is a brand in preparation.`,
    statusLink: 'Company status',
    pagesHeading: 'Company',
    servicesHeading: 'Opportunities',
    legalHeading: 'Legal',
    contactHeading: 'Get in touch',
    contactLink: 'Contact',
    privacy: 'Privacy notice',
    recruitmentPrivacy: 'Recruitment privacy notice',
    cookies: 'Cookie information',
    company: 'Legal & company information',
    rights: 'All rights reserved.',
    photoCredit: 'Photography is illustrative stock imagery from Unsplash.',
  },

  /** Alt text per image key. People shown are stock subjects, not candidates, staff or clients. */
  images: {
    hero: 'Rooftops of Athens stretching towards the hills, with the Acropolis rising above the city',
    neighbourhood: 'A narrow street in an Athens neighbourhood lined with old buildings',
    coast: 'Clear turquoise water and a sheltered bay on the coast at Parga',
    roadTrip: 'A road winding along the coastline near Paleochora in Crete',
    market: 'Fresh produce on display at the Athens Central Market',
    remoteWork: 'A person working on a laptop at a table',
    island: 'Whitewashed houses above the sea on the Cycladic island of Donousa',
    athensView: 'View over Athens towards the sea, with the Acropolis in the foreground',
    athensAcropolis: 'The Acropolis of Athens in golden evening light',
    athensStreet: 'People walking along a street in Athens on a sunny day',
  },

  /** Founder-experience presentation. The organisation names live in lib/config/company.ts. */
  experience: {
    listHeading: 'The founder’s prior professional experience includes work for',
    attribution:
      'These references describe the founder’s prior professional background only. They are not employers, partners or clients of Relavique, and no endorsement is implied.',
  },

  home: {
    hero: {
      eyebrow: brand.descriptor,
      title: brand.heroHeadline,
      intro: brand.heroCopy,
      shortLine: `${noFeeNote} ${vacancyNote}`,
    },
    strip: {
      label: 'What Relavique offers',
      items: [
        'Existing vacancies in Athens and Greece',
        'Dutch, German, Norwegian, Turkish, Hebrew and English',
        'Practical guidance on moving and settling',
        'Never a fee for candidates',
      ],
    },
    why: {
      eyebrow: 'Why Greece?',
      title: 'A working life with more daylight in it',
      intro:
        'Greece is not for everyone, and we would rather you decide with clear eyes. These are the practical reasons people from Northern Europe consider it.',
      items: [
        {
          title: 'An international employer scene',
          body: 'Athens is home to international companies that serve customers across Europe and need people who speak their customers’ languages.',
        },
        {
          title: 'Remote and hybrid options',
          body: 'Some employers offer hybrid or remote working within Greece. It varies by employer and role, and is confirmed per vacancy.',
        },
        {
          title: 'A workable time zone',
          body: 'Greece is one hour ahead of the Netherlands, Belgium, Germany, Switzerland, Austria and Norway, so working with home markets stays practical.',
        },
        {
          title: 'Climate and coast',
          body: 'Long, warm summers and mild winters, with the sea within reach of Athens for an evening swim or a weekend away.',
        },
        {
          title: 'Cost of living',
          body: 'Many everyday costs are lower than in Northern Europe, although rents in central Athens have risen. Compare carefully against the salary offered.',
        },
        {
          title: 'Everyday life',
          body: 'Neighbourhood cafés, local markets, late dinners and a pace of life that many people find easier to live with.',
        },
      ],
    },
    careers: {
      eyebrow: 'Careers you can start in Greece',
      title: 'Roles that put your languages to work',
      intro:
        'Most opportunities for multilingual professionals sit in customer-facing and operational teams. Roles vary by employer and by language.',
      items: [
        { title: 'Multilingual customer service', body: 'Helping customers in your native language by phone, email or chat.' },
        { title: 'Customer support', body: 'Resolving questions and issues for customers of a product or service.' },
        { title: 'Back office', body: 'Administrative and process work behind the scenes, often with written communication in your language.' },
        { title: 'Technical support', body: 'Helping users with software, devices or systems, usually with some technical training provided by the employer.' },
        { title: 'Sales support', body: 'Supporting sales teams and customers with orders, quotes and follow-up.' },
        { title: 'Customer success', body: 'Working with existing customers to help them get the most from a product.' },
      ],
      note: vacancyNote,
      cta: 'Explore opportunities',
    },
    process: {
      eyebrow: 'From interest to arrival',
      title: 'How it works',
      intro: 'A straightforward route from first interest to your first weeks in Greece.',
      steps: [
        { title: 'Register your interest', body: 'Fill in a short form. No CV or documents are needed at this stage.' },
        { title: 'Share your profile', body: 'Tell us about your languages, experience and preferences for location and start date.' },
        { title: 'We match you', body: 'We look for relevant existing vacancies at employers and share them with you.' },
        { title: 'Apply and interview', body: 'You apply and interview directly with the employer, who makes the hiring decision.' },
        { title: 'Prepare your move', body: 'If you are hired, we point you to practical help with housing, registration, tax, banking and healthcare.' },
        { title: 'Settle in', body: 'Start work and build your life in Greece.' },
      ],
      note: 'Timing depends on employers and their recruitment processes, not on Relavique. Nothing is guaranteed: not a job, an interview, a visa or a start date.',
    },
    apart: {
      eyebrow: 'What sets Relavique apart',
      title: 'Not a one-off placement',
      intro:
        'Most recruiters close the file when you sign. We stay in touch with you through your move, your first months and your career in Greece.',
      items: [
        {
          title: 'Support after the placement',
          body: 'We aim to keep in touch with every person we place, from arrival through settling in and your career.',
        },
        {
          title: 'Practical help with life in Greece',
          body: 'We point you to guidance on housing, registration, tax, banking and healthcare, and help you find the right local contacts.',
        },
        {
          title: 'A career, not just a job',
          body: 'We follow how things are going and help you consider your next step when you are ready.',
        },
        {
          title: 'One point of contact',
          body: 'You deal with a person who knows your story.',
        },
      ],
      note: 'Follow-up after a placement happens only if you agree, and you can stop it at any time. We are not legal, tax or immigration advisers; for those questions we point you to official sources or qualified professionals.',
    },
    life: {
      eyebrow: 'Life in Greece',
      title: 'What life outside work can look like',
      intro: 'A few glimpses of everyday Greece. Photography is illustrative stock imagery.',
      items: [
        { image: 'athensAcropolis', title: 'City life', caption: 'Athens mixes ancient sites with busy, lived-in neighbourhoods.' },
        { image: 'coast', title: 'Beaches and the coast', caption: 'Greece has a long coastline, with beaches on the mainland and the islands.' },
        { image: 'roadTrip', title: 'Weekend road trips', caption: 'Coastal roads, mountain villages and ferry ports are within reach for a weekend.' },
        { image: 'market', title: 'Food and markets', caption: 'Weekly street markets and the Athens Central Market are part of everyday life.' },
        { image: 'remoteWork', title: 'Working remotely', caption: 'Where an employer allows it, remote roles still require you to live in Greece.' },
      ],
    },
    audience: {
      eyebrow: 'Who this is for',
      title: 'Multilingual professionals ready for a change',
      intro: 'Relavique focuses on candidates whose native or strong language is in demand among employers in Greece.',
      items: [
        { title: 'Dutch and Belgian professionals', body: 'Dutch speakers from the Netherlands and Dutch-speaking Belgium.' },
        { title: 'German-speaking professionals', body: 'From Germany, Switzerland and Austria.' },
        { title: 'Norwegian professionals', body: 'Native or fluent Norwegian speakers.' },
        {
          title: 'Turkish-speaking professionals',
          body: 'Multilingual professionals with strong Turkish and English. Availability depends on current employer vacancies.',
        },
        {
          title: 'Hebrew-speaking professionals',
          body: 'Multilingual professionals with strong Hebrew and English. Availability depends on current employer vacancies.',
        },
        { title: 'English speakers with a second language', body: 'English speakers with another strong language. Other languages on request.' },
      ],
      note: 'Right-to-work and residence requirements apply. EU and EEA citizens can generally work in Greece; others need the appropriate permits.',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions candidates ask',
      items: [
        {
          q: 'What kind of jobs are available?',
          a: `Mainly multilingual customer service, customer support, back office, technical support, sales support and customer success roles. ${vacancyNote}`,
        },
        {
          q: 'Do I need to speak Greek?',
          a: 'Usually not for roles built around your native language, but it depends on the employer. Learning some Greek makes daily life easier and is always welcome.',
        },
        {
          q: 'Can I work remotely from Greece?',
          a: 'Some employers offer remote or hybrid working. Remote roles still require you to live in Greece. The working model is set by the employer per vacancy.',
        },
        {
          q: 'Do I need a visa or work permit?',
          a: 'Citizens of EU and EEA countries can generally work in Greece, with registration requirements after arrival. Candidates from other countries, including Turkey and Israel, usually need the right residence and work authorisation, which is arranged with the employer and the Greek authorities. Relavique does not provide legal or immigration advice; check official sources for your situation. Remote roles also require you to live in Greece.',
        },
        {
          q: 'Does Relavique charge candidates a fee?',
          a: 'No. Relavique never charges candidates. Our services are paid for by the employers we work with.',
        },
        {
          q: 'Is relocation support available?',
          a: 'For many roles, yes. Relocation support typically covers your flights and your first month in a hotel. It is not available for every vacancy, and terms vary by employer, so we confirm what is included for each role before you commit. We can also point you to practical information about moving.',
        },
        {
          q: 'What happens after I get the job?',
          a: 'If you would like us to, we stay in touch through your move and your first months, point you to practical guidance and local contacts, and are there to talk through your next career step when you are ready. This follow-up is optional: you choose whether you want it, and you can stop it at any time.',
        },
        {
          q: 'How long does it take?',
          a: 'It depends on employers’ vacancies and recruitment processes, not on Relavique. We cannot guarantee a timeline.',
        },
        {
          q: 'Is Greek tax and social insurance different from my home country?',
          a: 'Yes, Greek tax and social-insurance rules differ from those in Northern Europe, and moving can affect your situation in both countries. Get advice from the official authorities or a qualified tax adviser.',
        },
        {
          q: 'Can employers contact Relavique?',
          a: 'Yes. Employers with real vacancies for multilingual professionals in Greece can contact us through the employer form on our contact page. We have relationships with employers and invoice them for our services; candidates never pay.',
        },
      ],
    },
    finalCta: {
      title: brand.finalCtaBody,
      body: brand.tagline,
    },
  },

  services: {
    hero: {
      eyebrow: 'Opportunities',
      title: 'Careers for multilingual professionals in Greece',
      intro:
        'Employers in Athens and across Greece look for people who can work in their customers’ languages. Here is what those roles typically involve.',
    },
    families: {
      title: 'Job families',
      intro: 'Roles vary by employer and by language. These are the most common families.',
      items: [
        {
          id: 'customer-service',
          title: 'Multilingual customer service',
          body: 'Answering customer questions by phone, email or chat in your native language, for consumer or business customers.',
        },
        {
          id: 'customer-support',
          title: 'Customer support',
          body: 'Resolving orders, accounts, deliveries and complaints, often with follow-up across several channels.',
        },
        {
          id: 'back-office',
          title: 'Back office',
          body: 'Processing requests, checking data and handling written communication behind the scenes.',
        },
        {
          id: 'technical-support',
          title: 'Technical support',
          body: 'Helping users with software, devices or systems. Employers usually provide product training.',
        },
        {
          id: 'sales-support',
          title: 'Sales support',
          body: 'Supporting sales teams and customers with quotes, orders and follow-up.',
        },
        {
          id: 'customer-success',
          title: 'Customer success',
          body: 'Building relationships with existing customers and helping them get value from a product.',
        },
      ],
    },
    expect: {
      title: 'What to expect',
      items: [
        vacancyNote,
        'Language level and role requirements are assessed per vacancy by the employer.',
        'Roles may be office-based in Athens, hybrid, or remote within Greece. Remote roles require living in Greece.',
        'You apply and interview with the employer, who makes the hiring decision.',
      ],
    },
    requirements: {
      title: 'Before you apply',
      items: [
        'Right-to-work and residence requirements apply. EU and EEA citizens can generally work in Greece; others need the appropriate permits.',
        'You will need to live in Greece for any role, including remote ones.',
        'Relavique does not guarantee jobs, interviews, visas or start dates.',
      ],
    },
  },

  howItWorks: {
    hero: {
      eyebrow: 'How it works',
      title: 'From interest to arrival',
      intro:
        'Relavique connects you with existing vacancies at employers in Greece and points you to practical help for moving. Here is the journey, step by step.',
    },
    steps: [
      {
        title: 'Register your interest',
        body: 'Fill in a short form with your contact details. We do not ask for CVs, documents or ID at this stage.',
      },
      {
        title: 'Share your languages, experience and preferences',
        body: 'Tell us which languages you speak and how well, what experience you have, and whether you prefer Athens, remote work in Greece or are open.',
      },
      {
        title: 'We match you with relevant existing vacancies',
        body: 'When an employer has a vacancy that fits your profile, we share it with you. Your details go to an employer only after you agree.',
      },
      {
        title: 'You apply and interview with the employer',
        body: 'The employer runs its own selection process, assesses language level and role fit, and makes the hiring decision.',
      },
      {
        title: 'If you are hired, prepare your move',
        body: `We point you to practical help for housing, registration, tax, banking and healthcare. ${relocationNote}`,
      },
      {
        title: 'Settle in and build your life',
        body: 'Start work, find your neighbourhood and get to know Greece.',
      },
    ],
    timing: {
      title: 'Timing and guarantees',
      body: 'Timing depends on employers and their recruitment processes, not on Relavique. Nothing is guaranteed: not a job, an interview, a visa or a start date.',
    },
    practical: {
      title: 'Practical topics when moving',
      intro: 'If you are hired, these are the topics most people need to sort out. We point you to useful information; we do not give legal or tax advice.',
      items: [
        { title: 'Housing', body: 'Finding a place to rent, understanding deposits and contracts, and choosing a neighbourhood.' },
        { title: 'Registration', body: 'Registering your residence and obtaining a Greek tax number (AFM).' },
        { title: 'Tax', body: 'Understanding Greek tax obligations and how a move affects your situation at home.' },
        { title: 'Banking', body: 'Opening a Greek bank account for your salary and everyday payments.' },
        { title: 'Healthcare', body: 'Social-insurance registration and access to public and private healthcare.' },
      ],
      note: 'For your own situation, check official sources or ask a qualified adviser.',
    },
  },

  markets: {
    hero: {
      eyebrow: 'Languages and countries',
      title: 'Your language is your advantage',
      intro:
        'Employers in Greece look for native and fluent speakers who can work with customers in their own language. Relavique focuses on the languages below.',
    },
    languages: {
      title: 'Languages we focus on',
      items: [
        { title: 'Dutch', body: 'Native or fluent speakers from the Netherlands and Dutch-speaking Belgium.' },
        { title: 'German — Germany', body: 'Native or fluent speakers of standard German.' },
        { title: 'German — Switzerland', body: 'Speakers from Switzerland with fluent standard German.' },
        { title: 'German — Austria', body: 'Native or fluent German speakers from Austria.' },
        { title: 'Norwegian', body: 'Native or fluent Norwegian speakers.' },
        { title: 'Turkish', body: 'Native or fluent Turkish speakers, ideally with strong English. Availability depends on current vacancies.' },
        { title: 'Hebrew', body: 'Native or fluent Hebrew speakers, ideally with strong English. Availability depends on current vacancies.' },
        { title: 'English', body: 'English speakers, ideally with another strong language.' },
      ],
    },
    swiss: {
      title: 'A note on Swiss German',
      body: 'Most vacancies require standard German. Swiss German dialect is not assumed; if a role requires it, the employer will say so in the vacancy.',
    },
    other: {
      title: 'Other languages',
      body: 'Speak another language? Register your interest and tell us. We will let you know if relevant vacancies come up.',
    },
    note: 'Language level and role requirements are assessed per vacancy by the employer.',
  },

  about: {
    hero: {
      eyebrow: 'About',
      title: 'A career brand built around Greece',
      intro: `${company.name} is a Greece-based career and relocation brand in preparation. It helps multilingual professionals find existing jobs in Athens and across Greece, and understand what it takes to build a life there.`,
    },
    story: {
      title: 'Why Relavique exists',
      paragraphs: [
        'Many people in Northern Europe think about working in Greece, but find it hard to see which jobs exist, what they involve and what moving actually takes.',
        'Relavique is being built to close that gap: connecting multilingual professionals with real vacancies at employers, and giving honest, practical guidance on settling in.',
        'We do not run our own contact centre or employ candidates on behalf of clients. The employer hires you; we help you find the opportunity and prepare for the move.',
      ],
    },
    principles: {
      title: 'How we work',
      items: [
        { title: 'Honest about vacancies', body: 'We only share existing vacancies and never promise jobs, interviews, visas or start dates.' },
        { title: 'Your data, your choice', body: 'Your details are shared with an employer only after you agree.' },
        { title: 'Practical, not promotional', body: 'We describe life in Greece as it is, including the parts that take effort.' },
      ],
    },
    apart: {
      title: 'Not a one-off placement',
      body: 'Most recruiters close the file when you sign. We aim to stay in touch through your move, your first months and your career in Greece — only if you want us to, and you can stop at any time.',
    },
    founder: {
      title: 'Founder background',
      body: 'Relavique was founded by a Customer Experience professional with years of experience in multilingual customer operations across Europe. That prior professional background shapes how we understand the roles candidates apply for. It does not imply any relationship with, or endorsement by, former employers.',
    },
    status: {
      title: 'Company status',
      body: 'Relavique is a brand in preparation. Placement activity depends on any required Greek authorisation being in place.',
      link: 'Read the company status',
    },
  },

  careers: {
    hero: {
      eyebrow: 'Register your interest',
      title: 'Start your search for a career in Greece',
      intro:
        'Tell us about your languages, experience and preferences. When a relevant existing vacancy comes up, we will share it with you.',
    },
    expect: {
      title: 'What happens after you register',
      items: [
        'We review your details and keep them on file in line with the recruitment privacy notice.',
        'We contact you when a relevant existing vacancy comes up.',
        'Your details are shared with an employer only after you agree.',
        'You apply and interview directly with the employer.',
      ],
    },
    apart: {
      title: 'Not a one-off placement',
      body: 'If you are hired and would like it, we stay in touch through your move, your first months and your career in Greece. You can choose this in the form below and stop it at any time.',
    },
    requirements: {
      title: 'Good to know',
      items: [
        noFeeNote,
        vacancyNote,
        'Right-to-work and residence requirements apply. EU and EEA citizens can generally work in Greece; others need the appropriate permits.',
        'Remote roles require living in Greece.',
        'Registering does not guarantee a job, an interview or a start date.',
      ],
    },
    form: {
      title: 'Your details',
      intro: 'No CV or documents needed. Fields marked as required help us match you with relevant vacancies.',
    },
  },

  contact: {
    hero: {
      eyebrow: 'Contact',
      title: 'Get in touch',
      intro: 'Whether you are looking for a career in Greece or hiring multilingual professionals for real vacancies, here is how to reach us.',
    },
    candidates: {
      title: 'Candidates',
      body: 'Interested in working in Greece? Register your interest with a short form. It is the quickest way for us to match you with relevant vacancies.',
      cta: 'Register your interest',
    },
    employers: {
      title: 'Employers',
      intro: 'Do you have real vacancies in Greece for Dutch-, German-, Norwegian-, Turkish-, Hebrew- or English-speaking professionals? Tell us about them.',
    },
    aside: {
      title: 'What happens next',
      steps: [
        'We review your enquiry.',
        'We get in touch to discuss your vacancies.',
        'If there is a fit, we share relevant candidates — only with their agreement.',
      ],
      note: 'There is no obligation. Submitting an enquiry does not commit you to anything.',
    },
  },

  forms: {
    common: {
      required: 'Required',
      optional: 'optional',
      submit: 'Send enquiry',
      submitInterest: 'Register your interest',
      submitting: 'Sending…',
      errorSummary: 'Please check the highlighted fields.',
      notConfiguredTitle: 'Form submission is not enabled yet',
      notConfiguredBody:
        'This form is complete, but no email or CRM provider has been connected. Nothing you enter will be sent or stored.',
      notConfiguredResult:
        'Your details passed validation, but they were not sent because form delivery is not configured. Nothing has been stored.',
      successTitle: 'Thank you — your message has been sent',
      successBody: 'We will review it and get back to you.',
      errorTitle: 'Your message could not be sent',
      errorBody: 'Something went wrong on our side. Please try again later.',
      spamBlocked: 'Your submission could not be accepted. Please try again.',
      honeypot: 'Leave this field empty',
      selectPlaceholder: 'Select…',
      privacyBefore: 'I have read the',
      privacyAfter: 'and understand how my details will be used.',
      privacyLinkText: 'privacy notice',
      recruitmentPrivacyLinkText: 'recruitment privacy notice',
    },
    enquiry: {
      title: 'Employer enquiry',
      fields: {
        name: 'Name',
        workEmail: 'Work email',
        company: 'Company',
        vacancyTypes: 'Vacancy types',
        languages: 'Languages',
        languagesHint: 'Select all languages your vacancies require.',
        otherLanguage: 'Other language — please specify',
        otherLanguageHint: 'Required if you selected “Other”.',
        locations: 'Locations',
        locationsHint: 'For example: Athens office, hybrid, remote within Greece.',
        message: 'Message',
        messageHint: 'Briefly describe the vacancies, number of roles and timing.',
        marketing: 'Optional: I would like to receive occasional updates from you by email.',
      },
      languageOptions: {
        dutch: 'Dutch',
        germanGermany: 'German — Germany',
        germanSwitzerland: 'German — Switzerland',
        germanAustria: 'German — Austria',
        norwegian: 'Norwegian',
        turkish: 'Turkish',
        hebrew: 'Hebrew',
        english: 'English',
        other: 'Other',
      },
      vacancyTypeOptions: {
        customerService: 'Customer service / support',
        technicalSupport: 'Technical support',
        backOffice: 'Back office',
        salesSupport: 'Sales support',
        customerSuccess: 'Customer success',
        other: 'Other',
      },
    },
    candidate: {
      fields: {
        fullName: 'Full name',
        email: 'Email',
        country: 'Country of residence',
        citizenship: 'Citizenship',
        citizenshipHint: 'Used only to give general right-to-work guidance.',
        languages: 'Languages and proficiency',
        languagesHint:
          'For example: Dutch – native, German – fluent, English – fluent. We focus on Dutch, German, Norwegian, Turkish, Hebrew and English; other languages are welcome.',
        experience: 'Relevant experience',
        experienceHint: 'Briefly describe customer-service, support, office or related experience.',
        location: 'Preferred location',
        earliestStart: 'Earliest start',
        earliestStartHint: 'For example: “September” or “within three months”.',
        profileUrl: 'LinkedIn or profile URL',
        message: 'Message',
        followUp:
          'Optional: I would like Relavique to stay in touch with me after a placement, to support my move and career in Greece.',
        followUpHint: 'You can change your mind and stop this at any time.',
        dataNote:
          'Please do not include CVs, ID or passport numbers, your date of birth, or health or other sensitive information. We keep your details for a maximum of 24 months and share them with an employer only after you agree.',
      },
      locationOptions: {
        athens: 'Athens',
        remoteGreece: 'Remote, living in Greece',
        open: 'Open to either',
      },
    },
    errors: {
      required: 'This field is required.',
      email: 'Enter a valid email address, for example name@example.com.',
      url: 'Enter a valid web address starting with http:// or https://.',
      tooLong: 'This entry is too long.',
      selectOne: 'Select at least one option.',
      privacy: 'Please confirm you have read the privacy notice.',
    },
  },

  legal: {
    draftNotice:
      'This page is pending review by a qualified adviser and may be updated. Sections marked as still to be completed will be finalised after that review. It is not legal advice.',
    toComplete: 'To be completed',
    toConfirm: 'To be confirmed before launch',
    notYetRegistered: 'Not yet registered',
    docs: {
      privacy: {
        title: 'Privacy notice',
        description: 'How personal data submitted through this website is handled.',
        sections: [
          {
            heading: 'Who is responsible',
            body: `The data controller for personal data submitted through this website is ${company.legal.dataController} (enterprise number ${company.legal.belgianEntity.registrationNumber}). During 2026, preparatory activities for Relavique are conducted through this Belgian corporation. For any privacy question or request, email ${company.legal.privacyContact}.`,
          },
          {
            heading: 'What data we collect',
            body: 'Candidates: the details entered in the registration form, such as name, email, country of residence, optional citizenship, languages, experience, location preference, optional start date, optional profile link and message. Employers: name, work email, company, vacancy details and message.',
          },
          {
            heading: 'Why we use it',
            body: 'Candidate data is used to match people with existing employer vacancies and to contact them about relevant opportunities. It is shared with an employer only after the candidate agrees. If a candidate opts in, we also use their details to stay in touch after a placement. Employer data is used to respond to enquiries about vacancies. If you opt in separately, we may send occasional updates.',
          },
          { heading: 'Legal basis', body: 'The legal basis for each processing purpose will be documented here after legal review.' },
          {
            heading: 'Who receives it',
            body: 'Form submissions are delivered by email using Resend, an email delivery provider, and the website is hosted by Vercel. Candidate details are shared with a specific employer only after the candidate agrees. A complete list of processors will be confirmed here after legal review.',
          },
          {
            heading: 'How long we keep it',
            body: `Candidate data is kept for a maximum of 24 months, unless you ask us to delete it sooner. Employer enquiries are kept only as long as needed to handle the enquiry and any resulting business relationship. To request deletion, email ${company.legal.privacyContact}.`,
          },
          {
            heading: 'Your rights',
            body: `Depending on applicable law, you may have rights to access, correct, delete or restrict the use of your data, to withdraw consent, and to complain to a supervisory authority (in Belgium, the Data Protection Authority). To exercise your rights, email ${company.legal.privacyContact}.`,
          },
        ],
      },
      'recruitment-privacy': {
        title: 'Recruitment privacy notice',
        description: 'How personal data submitted by candidates interested in jobs in Greece is handled.',
        sections: [
          {
            heading: 'Who is responsible',
            body: `The data controller for candidate data is ${company.legal.dataController} (enterprise number ${company.legal.belgianEntity.registrationNumber}). During 2026, preparatory activities for Relavique are conducted through this Belgian corporation. For any privacy question or request, email ${company.legal.privacyContact}.`,
          },
          {
            heading: 'Purpose',
            body: 'We use the details you submit to match you with existing vacancies at employers in Greece, to contact you about relevant opportunities, and to point you to practical information about moving. We share your details with an employer only after you agree to that specific introduction.',
          },
          {
            heading: 'What data we collect',
            body: 'Your name, email, country of residence, optional citizenship (used only for general right-to-work guidance), languages and proficiency, experience, location preference, optional earliest start date, optional profile link, optional message, and whether you would like follow-up after a placement. We do not collect CVs or files, ID or passport numbers, dates of birth or special-category data through this website.',
          },
          {
            heading: 'Optional follow-up after a placement',
            body: `In the registration form you can choose whether you would like us to stay in touch after a placement, to support your move and career in Greece. This is optional and unticked by default. If you choose it, we use your contact details to check in with you and point you to practical guidance. You can stop this at any time by telling us or emailing ${company.legal.privacyContact}.`,
          },
          { heading: 'Legal basis', body: 'The legal basis for recruitment processing will be documented here after legal review.' },
          {
            heading: 'Retention',
            body: `We keep your details for a maximum of 24 months, so we can match you with vacancies that open later. You can ask us to delete them sooner at any time by emailing ${company.legal.privacyContact}.`,
          },
          {
            heading: 'Pending adviser review',
            body: 'Retention for people who stay in ongoing contact with us after a placement, and the legal basis for that processing, are still being reviewed by a qualified adviser. This section will be updated after that review.',
          },
          {
            heading: 'Your rights',
            body: `Depending on applicable law, you may access, correct or delete your data, object to or restrict its use, withdraw your agreement to share it with an employer, and complain to a supervisory authority (in Belgium, the Data Protection Authority). To exercise your rights, email ${company.legal.privacyContact}.`,
          },
        ],
      },
      cookies: {
        title: 'Cookie information',
        description: 'Information about cookies used on this website.',
        sections: [
          { heading: 'Current use', body: 'This website does not use analytics, advertising or tracking cookies. It sets one functional cookie to remember the website language you choose.' },
          { heading: 'Language preference cookie', body: 'Name: NEXT_LOCALE. Purpose: remembers your selected website language. Duration: one year. It is only set when you choose a language.' },
          { heading: 'Future changes', body: 'If analytics or other non-essential cookies are added in future, this page will be updated and consent will be requested before they are used.' },
        ],
      },
      company: {
        title: 'Legal & company information',
        description: 'Company status and legal details.',
        sections: [],
      },
    },
    companyStatus: {
      title: 'Company status',
      body: 'Relavique is a brand being developed to help multilingual professionals find existing jobs in Greece and settle there. During 2026, preparatory activities are conducted through the founder’s Belgian corporation. A Greek private company (IKE) is being established and is intended to become operational on 1 January 2027, subject to completion of the necessary incorporation and operational arrangements. This date is an intention, not a commitment. Agreements, personal data and obligations do not transfer automatically on that date; any change in the responsible entity will be reflected on this page.',
      placementNote:
        'Relavique is a brand in preparation. Placement activity depends on any required Greek authorisation being in place. This page does not state that any licence or approval has been obtained.',
      brandNote: '“Relavique” is a brand name, not the registered legal name of either company.',
    },
    belgianEntityTitle: 'Belgian corporation (preparatory activities, 2026)',
    greekEntityTitle: 'Greek private company (IKE) — being established',
    companyFields: {
      brand: 'Brand',
      legalName: 'Legal entity name',
      legalForm: 'Legal form',
      registrationNumber: 'Enterprise / registration number',
      vatNumber: 'VAT number',
      taxNumber: 'Tax registration',
      registeredAddress: 'Registered address',
      transitionDate: 'Intended operational date',
      dataController: 'Data controller for this website',
      privacyContact: 'Privacy contact',
      email: 'Email',
      phone: 'Phone',
    },
  },

  notFound: {
    title: 'Page not found',
    body: 'The page you are looking for does not exist or has been moved.',
  },
}

export type Dictionary = typeof en
