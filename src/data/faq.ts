import { Content as AudienceAnswer } from "./faq/audience.md";
import { Content as AuthenticityAnswer } from "./faq/authenticity.md";
import { Content as CampaignCoordinationAnswer } from "./faq/campaign-coordination.md";
import { Content as CampaignFormatsAnswer } from "./faq/campaign-formats.md";
import { Content as CampaignTimingAnswer } from "./faq/campaign-timing.md";
import { Content as ContentPlacementAnswer } from "./faq/content-placement.md";
import { Content as CreatorMatchingAnswer } from "./faq/creator-matching.md";
import { Content as CreatorTypesAnswer } from "./faq/creator-types.md";
import { Content as CreatorVisibilityAnswer } from "./faq/creator-visibility.md";
import { Content as ExpectedResultsAnswer } from "./faq/expected-results.md";
import { Content as GeographicTargetingAnswer } from "./faq/geographic-targeting.md";
import { Content as GettingStartedAnswer } from "./faq/getting-started.md";
import { Content as MessagingGuidelinesAnswer } from "./faq/messaging-guidelines.md";
import { Content as MinimumBudgetAnswer } from "./faq/minimum-budget.md";
import { Content as OwnedMediaAnswer } from "./faq/owned-media.md";
import { Content as PaymentsAnswer } from "./faq/payments.md";
import { Content as PerformanceTrackingAnswer } from "./faq/performance-tracking.md";
import { Content as PilotCampaignAnswer } from "./faq/pilot-campaign.md";
import { Content as PreviousResultsAnswer } from "./faq/previous-results.md";
import { Content as PricingAnswer } from "./faq/pricing.md";
import { Content as SpecialistAudiencesAnswer } from "./faq/specialist-audiences.md";

// Edit answers in the Markdown files above. Links, lists, emphasis, and tables
// are supported. Categories and question order live here.
// Keep question IDs stable: they are used in shared links to answers.
export const faqCategories = [
  {
    id: "pricing-performance",
    title: "Pricing & performance",
    questions: [
      {
        id: "minimum-budget",
        question:
          "What is the minimum budget required to run a campaign with you?",
        Answer: MinimumBudgetAnswer,
      },
      {
        id: "performance-tracking",
        question: "How is performance being tracked?",
        Answer: PerformanceTrackingAnswer,
      },
      {
        id: "expected-results",
        question: "What results can we expect?",
        Answer: ExpectedResultsAnswer,
      },
      {
        id: "pricing",
        question: "Do you charge fixed fees or performance-based pricing?",
        Answer: PricingAnswer,
      },
      {
        id: "payments",
        question: "How do payments work?",
        Answer: PaymentsAnswer,
      },
      {
        id: "previous-results",
        question: "Can you share results from previous campaigns?",
        Answer: PreviousResultsAnswer,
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
        Answer: GettingStartedAnswer,
      },
      {
        id: "pilot-campaign",
        question: "Can we run a test or pilot campaign?",
        Answer: PilotCampaignAnswer,
      },
      {
        id: "campaign-timing",
        question: "How far ahead should I schedule a campaign?",
        Answer: CampaignTimingAnswer,
      },
      {
        id: "campaign-formats",
        question: "Which platforms and content formats do you offer?",
        Answer: CampaignFormatsAnswer,
      },
      {
        id: "campaign-coordination",
        question:
          "How much coordination is required between brands and creators?",
        Answer: CampaignCoordinationAnswer,
      },
      {
        id: "owned-media",
        question: "Can you combine creators with your own media channels?",
        Answer: OwnedMediaAnswer,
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
        Answer: AudienceAnswer,
      },
      {
        id: "geographic-targeting",
        question: "Can you target by country or region?",
        Answer: GeographicTargetingAnswer,
      },
      {
        id: "specialist-audiences",
        question:
          "We target a very narrow, high-end technical profile. Can you cater for that?",
        Answer: SpecialistAudiencesAnswer,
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
        Answer: AuthenticityAnswer,
      },
      {
        id: "content-placement",
        question: "Will I know exactly where my content appears?",
        Answer: ContentPlacementAnswer,
      },
      {
        id: "messaging-guidelines",
        question: "Can we provide messaging guidelines?",
        Answer: MessagingGuidelinesAnswer,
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
        Answer: CreatorTypesAnswer,
      },
      {
        id: "creator-visibility",
        question:
          "Can we see which creators and publications will be included in our campaign?",
        Answer: CreatorVisibilityAnswer,
      },
      {
        id: "creator-matching",
        question: "Can we choose which creators to work with?",
        Answer: CreatorMatchingAnswer,
      },
    ],
  },
];
