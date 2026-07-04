import { BrandLogo } from "@stockshift/ui";
import { appMetadata } from "@stockshift/utils";

const productLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faqs", label: "FAQs" },
] as const;

const useCases = [
  "Rabbit feed sellers",
  "Rice and grain distributors",
  "Farm input retailers",
  "Retail pack sellers",
] as const;

export function LandingFooter() {
  return (
    <footer className="relative z-10 border-t border-border bg-background pb-[calc(8rem+env(safe-area-inset-bottom))] pt-16 transition-colors duration-300 md:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <BrandLogo name={appMetadata.name} />
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              Mobile-first sales, inventory, price history, offline sync, and
              closeout software for unit-based field teams.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              © {new Date().getFullYear()} StockShift. All rights reserved.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-foreground">Product</h2>
            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              {productLinks.map((link) => (
                <a
                  href={link.href}
                  className="transition-colors hover:text-[#18211c] dark:hover:text-white"
                  key={link.href}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-foreground">Use Cases</h2>
            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              {useCases.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-foreground">Company</h2>
            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <a
                href="/pricing"
                className="transition-colors hover:text-[#18211c] dark:hover:text-white"
              >
                Pricing
              </a>
              <a
                href="/privacy"
                className="transition-colors hover:text-[#18211c] dark:hover:text-white"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="transition-colors hover:text-[#18211c] dark:hover:text-white"
              >
                Terms of Service
              </a>
              <a
                href="mailto:hello@stockshift.co"
                className="transition-colors hover:text-[#18211c] dark:hover:text-white"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
