import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export default function CampaignLink({
  label = "Discuss your campaign",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <Button
      asChild
      size="lg"
      className={cn(
        "group h-12 rounded-full px-6 font-semibold motion-safe:hover:-translate-y-0.5",
        className,
      )}
    >
      <a href="/contact">
        {label}
        <ArrowUpRight
          aria-hidden="true"
          className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      </a>
    </Button>
  );
}
