import type { MarkdownInstance } from "astro";

// Edit answers in src/data/faq/<question-id>.md. Links, lists, emphasis, and
// tables are supported. Categories and question order live here.
// Keep question IDs stable: they are used in shared links to answers.
const answers = import.meta.glob<MarkdownInstance<Record<string, never>>>(
  "./faq/*.md",
  { eager: true },
);

const categories = [
  {
    id: "pricing-performance",
    title: "Pricing & performance",
    questions: [
      {
        id: "minimum-budget",
        question:
          "What is the minimum budget required to run a campaign with you?",
      },
      {
        id: "performance-tracking",
        question: "How is performance being tracked?",
      },
      {
        id: "expected-results",
        question: "What results can we expect?",
      },
      {
        id: "pricing",
        question: "Do you charge fixed fees or performance-based pricing?",
      },
      {
        id: "payments",
        question: "How do payments work?",
      },
      {
        id: "previous-results",
        question: "Can you share results from previous campaigns?",
      },
    ],
  },
  {
    id: "campaigns",
    title: "Campaigns",
    questions: [
      {
        id: "getting-started",
        question: "How do we get started?",
      },
      {
        id: "pilot-campaign",
        question: "Can we run a test or pilot campaign?",
      },
      {
        id: "campaign-timing",
        question: "How far ahead should I schedule a campaign?",
      },
      {
        id: "campaign-formats",
        question: "Which platforms and content formats do you offer?",
      },
      {
        id: "campaign-coordination",
        question:
          "How much coordination is required between brands and creators?",
      },
      {
        id: "owned-media",
        question: "Can you combine creators with your own media channels?",
      },
    ],
  },
  {
    id: "audience-targeting",
    title: "Audience & targeting",
    questions: [
      {
        id: "audience",
        question: "Who is your audience?",
      },
      {
        id: "geographic-targeting",
        question: "Can you target by country or region?",
      },
      {
        id: "specialist-audiences",
        question:
          "We target a very narrow, high-end technical profile. Can you cater for that?",
      },
    ],
  },
  {
    id: "content",
    title: "Content",
    questions: [
      {
        id: "authenticity",
        question: "Who creates the content?",
      },
      {
        id: "content-placement",
        question: "Will I know exactly where my content appears?",
      },
      {
        id: "messaging-guidelines",
        question: "Can we provide messaging guidelines?",
      },
    ],
  },
  {
    id: "creator-roster",
    title: "Creator roster",
    questions: [
      {
        id: "creator-types",
        question: "What types of creators and publications do you work with?",
      },
      {
        id: "creator-visibility",
        question:
          "Can we see which creators and publications will be included in our campaign?",
      },
      {
        id: "creator-matching",
        question: "Can we choose which creators to work with?",
      },
    ],
  },
];

export const faqCategories = categories.map((category) => ({
  ...category,
  questions: category.questions.map((question) => {
    const answer = answers[`./faq/${question.id}.md`];
    if (!answer) throw new Error(`Missing FAQ answer: faq/${question.id}.md`);
    return {
      ...question,
      Answer: answer.Content,
      html: answer.compiledContent,
    };
  }),
}));
