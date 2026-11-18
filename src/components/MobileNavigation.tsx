import { useEffect, useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  SheetClose,
} from "./ui/sheet";

export const navigation = [
  { href: "/about", label: "About" },
  { href: "/mediakit", label: "Media Kit" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function MobileNavigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open navigation">
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent className="border-border text-foreground">
        <SheetHeader className="px-6 pt-12">
          <SheetTitle className="text-3xl">Let’s make an impact.</SheetTitle>
          <SheetDescription>
            Technical products. Trusted voices.
          </SheetDescription>
        </SheetHeader>
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-2 px-6"
        >
          {navigation.map(({ href, label }) => (
            <SheetClose asChild key={href}>
              <a
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="flex items-center justify-between rounded-xl px-4 py-4 text-lg font-medium transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
              >
                {label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
