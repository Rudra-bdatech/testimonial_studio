/** Every word on the page. Carried over from testimonials.bdatech.in; only words that named a product shop now name a service. */
export const APP = (import.meta.env.VITE_APP_ORIGIN as string | undefined) ?? 'https://testimonials.bdatech.in';

export const links = {
  signup: `${APP}/dashboard/signup`,
  login: `${APP}/dashboard/login`,
  billing: `${APP}/dashboard/billing`,
  pricing: `${APP}/pricing`,
  widget: `${APP}/testimonial-widget`,
  privacy: `${APP}/privacy`,
  terms: `${APP}/terms`,
  contactApi: `${APP}/api/public/contact`,
};

export const languages = {
  en: {
    label: 'English', title: 'Your testimonial',
    help: 'One short note is enough. Extra fields only appear if this project asks for them.',
    name: 'Your name', namePh: 'Jane Cooper', quotePh: 'What changed for you after working together?',
    rating: 'Rating', submit: 'Submit testimonial',
    consent: (s: string) => `I agree that ${s} can display my name, words, and any media I added.`,
  },
  hi: {
    label: 'हिन्दी', title: 'आपका अनुभव', help: 'कुछ ही पंक्तियाँ काफ़ी हैं।',
    name: 'आपका नाम', namePh: 'प्रिया शर्मा', quotePh: 'हमारे साथ काम करने के बाद आपके लिए क्या बदला?',
    rating: 'रेटिंग', submit: 'भेजें',
    consent: (s: string) => `मैं सहमत हूँ कि ${s} मेरा नाम, मेरा अनुभव और मेरी जोड़ी गई फ़ोटो/वीडियो दिखा सकता है।`,
  },
  mr: {
    label: 'मराठी', title: 'तुमचा अनुभव', help: 'काही ओळी पुरेशा आहेत.',
    name: 'तुमचे नाव', namePh: 'प्रिया देशपांडे', quotePh: 'आमच्यासोबत काम केल्यानंतर तुमच्यासाठी काय बदलले?',
    rating: 'रेटिंग', submit: 'पाठवा',
    consent: (s: string) => `${s} माझे नाव, माझा अनुभव आणि मी जोडलेले फोटो/व्हिडिओ दाखवू शकते, याला माझी संमती आहे.`,
  },
  ta: {
    label: 'தமிழ்', title: 'உங்கள் கருத்து', help: 'சில வரிகள் போதும்.',
    name: 'உங்கள் பெயர்', namePh: 'ப்ரியா ராமன்', quotePh: 'எங்களுடன் இணைந்த பிறகு உங்களுக்கு என்ன மாறியது?',
    rating: 'மதிப்பீடு', submit: 'அனுப்பு',
    consent: (s: string) => `என் பெயர், என் கருத்து மற்றும் நான் சேர்த்த புகைப்படம்/வீடியோவை ${s} காட்ட நான் ஒப்புக்கொள்கிறேன்.`,
  },
};
export type Lang = keyof typeof languages;

export const examples = [
  { name: 'Anita Kulkarni', initials: 'AK', title: 'Regular customer (example)', quote: 'They remember my style every time I walk in. The best haircut in Pune, and always fresh.' },
  { name: 'Dr. Ramesh Nair', initials: 'DN', title: 'Patient, Kochi (example)', quote: 'The clinic explained everything clearly and never rushed us. My mother felt at ease from the first visit.' },
  { name: 'Farhan Shaikh', initials: 'FS', title: 'Wedding order (example)', quote: 'Stitched on time for the wedding, and the fit was perfect. My whole family now goes to them.' },
];

export const designs = [
  { id: 'single', label: 'One quote' },
  { id: 'grid', label: 'Grid of cards' },
  { id: 'marquee', label: 'Moving strip' },
  { id: 'badge', label: 'Rating badge' },
  { id: 'stack', label: 'Happy customers' },
] as const;
/** `onDark` is the same hue, light enough to read on the dark background. */
export const colours = [
  { value: '#2563eb', onDark: '#60a5fa', label: 'Blue' },
  { value: '#15803d', onDark: '#4ade80', label: 'Green' },
  { value: '#9f1239', onDark: '#fb7185', label: 'Maroon' },
  { value: '#c2410c', onDark: '#fb923c', label: 'Orange' },
  { value: '#0f172a', onDark: '#cbd5e1', label: 'Black' },
];
export const backgrounds = [
  { id: 'white', label: 'White', bg: '#ffffff', card: '#f3f6fb', text: '#0f172a', sub: '#4b5a72' },
  { id: 'grey', label: 'Light grey', bg: '#edf1f7', card: '#ffffff', text: '#0f172a', sub: '#4b5a72' },
  { id: 'dark', label: 'Dark', bg: '#0f172a', card: '#1e293b', text: '#f8fafc', sub: '#b6c2d4' },
];

export const steps = [
  { title: 'First, send your link on WhatsApp.', text: 'Copy your form link and send it to a happy customer. You can also print the QR code and keep it at your counter.' },
  { title: 'Then approve the ones you like.', text: 'Every testimonial waits in your inbox. Nothing appears on your website until you press Approve.' },
  { title: 'It appears on your website.', text: 'Copy one line of code into your website once, or email it to the person who looks after it. New testimonials show up by themselves.' },
];

export const photos = [
  { name: 'kirana', widths: [800, 1200, 1600], w: 1600, h: 1063, alt: 'A neighbourhood grocery store with rice sacks stacked at the entrance', caption: 'A neighbourhood kirana store', credit: '“Kirana shop” by Renzilde, CC BY-SA 3.0, Wikimedia Commons', href: 'https://commons.wikimedia.org/w/index.php?curid=24292781' },
  { name: 'sweets', widths: [480, 800, 1024], w: 1024, h: 768, alt: 'A glass counter full of Indian sweets on steel trays', caption: 'A sweet shop counter', credit: '“Indian Sweets” by mrsdkrebs, CC BY 2.0, Flickr', href: 'https://www.flickr.com/photos/56041749@N02/9892155936' },
  { name: 'lehenga', widths: [800, 1200, 1920], w: 1920, h: 1440, alt: 'A shopkeeper holds up a blue lehenga in a clothes shop full of folded fabric', caption: 'A clothes shop showing its stock', credit: '“A store person showcases a lehenga” by Siddharth Srivastava, CC BY-SA 3.0, Wikimedia Commons', href: 'https://commons.wikimedia.org/wiki/File:A-store-person-showcases-a-lehenga.jpg' },
];

export const trust = [
  { term: 'Reviews people can check', text: 'Reviews you bring in from Google, LinkedIn or X keep a link to the original, and each one has a public page showing where it came from.' },
  { term: 'Permission on record', text: 'Every customer ticks a box to say you may show their words. We save the date with their testimonial.' },
  { term: 'Nothing goes live without you', text: 'New testimonials wait for your approval. You can hide any of them later in one click.' },
  { term: 'Your data, your copy', text: 'Download all your testimonials as a spreadsheet whenever you like.' },
  { term: 'Safe payment in rupees', text: 'Pay by UPI or card through Razorpay. Cancel the Pro plan any time from your billing page.' },
  { term: 'A person to talk to', text: 'Write to us from the bottom of this page and a person replies by email.' },
];

export const notes = [
  { id: 'tabs', term: 'New and approved', text: 'New testimonials wait here. Approved ones are on your website.' },
  { id: 'star', term: 'Favourites', text: 'Star your best ones and show only those if you like.' },
  { id: 'mood', term: 'Customer mood', text: 'Each one is marked happy, neutral or unhappy, so problems stand out.' },
  { id: 'source', term: 'Checked source', text: 'Imported reviews show where they came from, with a public proof page.' },
  { id: 'tags', term: 'Tags', text: 'Group testimonials by product or service, like Lighting or Catering.' },
  { id: 'actions', term: 'Approve or archive', text: 'One click puts it on your website. Archive hides it without deleting.' },
];

export const letter = [
  'Most small businesses we know have wonderful reviews. They are just in the wrong place: in WhatsApp chats, on Google, or only in people\'s memories.',
  'We built Testimonial Studio so an owner can collect those words with one link and put them on their website the same day, without hiring a developer.',
  'It is priced in rupees, and your customers can reply in English, Hindi, Marathi or Tamil.',
  'If you would rather we set everything up for you, our team checks every one of those setups by hand. That is why we take only 10 of them.',
  'If you get stuck, write to us at the bottom of this page. You will hear back from a person.',
];

export const planRows = [
  'Projects (one per business)', 'Team members', 'Video length', 'Number of videos',
  'Small “Collected with Testimonial Studio” badge', 'Your own web address', 'We put it on your website for you',
];
export const plans = [
  { name: 'Free', price: '₹0', cadence: 'forever', values: ['3', '2', '90 seconds', '25', 'Shown', 'No', 'No'], cta: 'Create a free workspace', href: links.signup },
  { name: 'Pro', price: '₹1,499', cadence: '/ month', values: ['50', '10', '180 seconds', '500', 'Removed', 'Yes', 'No'], cta: 'Start Pro', href: links.billing },
  { name: 'Done-for-you', price: '₹39,999', cadence: 'one-time', values: ['50', '10', '180 seconds', '500', 'Removed', 'Yes', 'Yes, 10 places only'], cta: 'Book setup', href: links.billing },
];

export const faqs = [
  { q: 'What does my customer have to do?', a: 'Open your link, type their name and a few lines, and tick a box to say you may show it. You can also ask for a photo, star rating, job title, or a short video.' },
  { q: 'How do I put it on my website?', a: 'Pick a design and press Copy code, then paste it into your website. It works with WordPress, Wix, Shopify, Webflow and any site that accepts HTML. Or press Email it and we send the code to the person who looks after your website.' },
  { q: 'Can I keep a testimonial off my website?', a: 'Yes. New testimonials wait until you approve them. You can hide one later without deleting it.' },
  { q: 'Can I add reviews I already have?', a: 'Yes. Paste a link to a Google, X, LinkedIn, G2, Trustpilot, Capterra or Product Hunt review. Moving from Senja or Testimonial.to? Upload their export file. LinkedIn sometimes blocks this, so a LinkedIn import can fail.' },
  { q: 'What does the Verified mark mean?', a: 'Reviews brought in from a real link get a Verified mark that opens a page showing where it came from. Ones you mark yourself are labelled as verified by your business.' },
  { q: 'Do I need a developer?', a: 'No. You create a project, share your form link, approve testimonials, and copy one line of code. If you prefer, we can set it all up for you.' },
  { q: 'Can someone in my team help?', a: 'Yes. Invite them by email. They can approve testimonials without your password.' },
  { q: 'What does it cost?', a: 'It is free to start. Free pages show a small “Collected with Testimonial Studio” badge. Pro is ₹1,499 per month: it removes the badge and adds your own web address, more team members and longer videos. Full setup by us is ₹39,999, one time, limited to 10 businesses.' },
  { q: 'How do I pay?', a: 'In Indian rupees, by UPI or card, through Razorpay.' },
];
