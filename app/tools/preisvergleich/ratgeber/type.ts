export type Guide = {
  slug: string;
  // Short label used on the guide index
  label: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  example: {
    title: string;
    columns: string[];
    rows: string[][];
    takeaway: string;
  };
  sections: {
    title: string;
    text: string;
    steps?: string[];
    formula?: string;
  }[];
  question: string;
  answer: string;
  sources?: { label: string; url: string }[];
};
