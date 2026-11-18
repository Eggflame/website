import { UsersRound, Radar, Handshake } from "lucide-react";
import { Card, CardHeader, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

const steps = [
  {
    icon: UsersRound,
    title: "Find the right voices",
    text: "Reach developers through technical creators their audience already trusts.",
  },
  {
    icon: Radar,
    title: "Make the message land",
    text: "Show how your product works and where it fits into an engineer’s day.",
  },
  {
    icon: Handshake,
    title: "We handle the details",
    text: "Campaign management, tracking, and payments. One point of contact, end to end.",
  },
];

export default function CampaignCards() {
  return (
    <section
      aria-labelledby="campaign-process"
      className="mx-auto max-w-6xl px-4 py-16 md:py-24"
    >
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="secondary" className="mb-4 px-3 py-1">
            From complex to compelling
          </Badge>
          <h2
            id="campaign-process"
            className="text-3xl font-bold tracking-tight md:text-4xl"
          >
            Your campaign, taken care of.
          </h2>
        </div>
        <a
          href="/about"
          className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Meet Eggflame →
        </a>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }, index) => (
          <Card
            key={title}
            className="relative overflow-hidden border-border shadow-none"
          >
            <CardHeader>
              <div className="mb-4 flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                  <Icon
                    aria-hidden="true"
                    className="size-6"
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="text-sm tabular-nums text-muted-foreground"
                >
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-2xl font-semibold">{title}</h3>
            </CardHeader>
            <CardContent>
              <p className="leading-relaxed text-muted-foreground">{text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
