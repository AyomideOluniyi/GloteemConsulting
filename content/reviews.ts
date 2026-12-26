export interface BookReview {
  name: string;
  title: string;
  /** Word for word extract from the reader's Amazon review. */
  quote: string;
  verified: boolean;
}

/** Five star Amazon UK reviews of The Leadership Bridge. */
export const leadershipBridgeReviews: BookReview[] = [
  {
    name: 'Timi',
    title: 'Must read',
    quote: "One of the most refreshing leadership books I've read in a while.",
    verified: true,
  },
  {
    name: 'Olu',
    title: 'People’s Management: Trust, Empathy, Results',
    quote: 'Here, servant leadership feels disciplined and strategic, definitely not soft.',
    verified: false,
  },
  {
    name: 'Catherine S.',
    title: 'Excellent!!! A must read and have book',
    quote: '...a book you go back to read and revise on.',
    verified: true,
  },
  {
    name: 'Tee',
    title: 'Leadership that puts people first',
    quote: 'What stood out to me is how practical the ideas are and how relevant they feel to real life situations.',
    verified: true,
  },
  {
    name: 'Joseph Ojo',
    title: 'Must Read, Must Have!',
    quote: '‘Servant leadership strengthens accountability, not weakens it’',
    verified: true,
  },
];
