export interface BookReview {
  name: string;
  title: string;
  /** The reader's full Amazon review, with only spelling and punctuation slips tidied. */
  quote: string;
  verified: boolean;
}

/** Five star Amazon UK reviews of The Leadership Bridge. */
export const leadershipBridgeReviews: BookReview[] = [
  {
    name: 'Timi',
    title: 'Must read',
    quote: "One of the most refreshing leadership books I've read in a while. What makes it stand out is that the author has actually lived everything she writes about, from running bank branches in Nigeria to building a support team from scratch in the UK. The stories are real, the lessons are practical, and some of it genuinely made me stop and think. The empathy chapter alone was worth it. If you're in any kind of leadership role or working towards one, do yourself a favour and read this.",
    verified: true,
  },
  {
    name: 'Catherine S.',
    title: 'Excellent!!! A must read and have book',
    quote: "This is an excellent book. It's not a one-off read book, it's a book you go back to read and revise on. It serves as a guideline for everyday activities for leaders/bosses.\nThis book also serves as an evaluation tool which will enable one to examine how you are doing and guide you in your leadership role.\nAs stated in the book, it's not meant for leaders alone but everyone because there is a need to prepare for being a leader and this book does it.\nIt also has real-world scenarios that one can relate to and also the way to resolve each difficulty in each of the scenarios is in the book.\nThis is a must read for everyone, I strongly recommend it.\nIt is 100% needed in every home and office.",
    verified: true,
  },
  {
    name: 'Olu',
    title: 'People’s Management: Trust, Empathy, Results',
    quote: "I really like how the book shows that serving first, building trust, empathy, clarity, and consistency, actually drives better performance and helps handle tough changes without sacrificing results. Here, servant leadership feels disciplined and strategic, definitely not soft.\nIt's short, relatable, and perfect for busy leaders who want to stay people focused while still getting strong outcomes.\nGreat pick if you're looking for practical, real-world leadership wisdom.",
    verified: false,
  },
  {
    name: 'Tee',
    title: 'Leadership that puts people first',
    quote: "This is a thoughtful and well-written take on leadership, with a strong focus on serving people rather than just driving results. What stood out to me is how practical the ideas are and how relevant they feel to real life situations. It's a good read for anyone looking to lead in a more grounded and intentional way.",
    verified: true,
  },
  {
    name: 'Joseph Ojo',
    title: 'Must Read, Must Have!',
    quote: "‘Servant leadership strengthens accountability, not weakens it’\nYou've truly demonstrated what leadership means. Every leader, or aspiring leader, must be willing to serve.\nThe book is a must read & must have!",
    verified: true,
  },
];
