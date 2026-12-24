export interface PublicationLink {
  label: string;
  url: string;
}

export interface Publication {
  id: string;
  title: string;
  format: string;
  description: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  /** Main button, linking straight to the shop. */
  cta: PublicationLink;
  /** Other editions, where there are any. */
  editions?: PublicationLink[];
}

export const publications: Publication[] = [
  {
    id: 'the-leadership-bridge',
    title: 'The Leadership Bridge',
    format: 'Book',
    description: 'A practical guide to servant leadership, people development and organisational performance.',
    cover: '/publications/the-leadership-bridge.jpg',
    coverWidth: 844,
    coverHeight: 1350,
    cta: { label: 'Explore Book', url: 'https://bit.ly/LeadershipBridgeUK' },
  },
  {
    id: 'beyond-response-time',
    title: 'Beyond Response Time',
    format: 'Book',
    description: 'A practical guide to customer support excellence, featuring frameworks and real workplace scenarios.',
    cover: '/publications/beyond-response-time.jpg',
    coverWidth: 844,
    coverHeight: 1350,
    cta: { label: 'Explore Book', url: 'https://www.amazon.co.uk/dp/B0HQYKXHVN' },
    editions: [
      { label: 'Kindle', url: 'https://www.amazon.co.uk/dp/B0HQYKXHVN' },
      { label: 'Paperback', url: 'https://www.amazon.co.uk/dp/1919448535' },
      { label: 'Hardcover', url: 'https://www.amazon.co.uk/dp/1919448551' },
    ],
  },
  {
    id: 'the-leadership-edge',
    title: 'The Leadership Edge: Growth and Clarity Journal',
    format: 'Daily journal',
    description: 'A daily journal designed to encourage intentional reflection, personal growth, clarity and productivity.',
    cover: '/publications/the-leadership-edge-journal.jpg',
    coverWidth: 900,
    coverHeight: 1349,
    cta: { label: 'Get Your Copy', url: 'https://www.amazon.co.uk/dp/1919448578' },
  },
  {
    id: 'clarity-and-growth-journal',
    title: 'Clarity and Growth Journal: Thirty Day Digital Edition',
    format: 'Digital journal',
    description: 'A guided digital journal for reflection, personal development and intentional growth, available through Nestuge.',
    cover: '/publications/clarity-and-growth-journal.jpg',
    coverWidth: 900,
    coverHeight: 675,
    cta: { label: 'Get Your Copy', url: 'https://nestuge.me/gloteemconsultingltd' },
  },
];
