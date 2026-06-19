import Link from "next/link";
import { navItems, siteConfig } from "@/lib/constants";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
            {/* Brand */}
            <div className="md:col-span-5">
              <Link href="/" className="text-lg font-semibold tracking-tight">
                Husnain<span className="text-muted-foreground font-normal">.dev</span>
              </Link>
              <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
                Technology executive helping startups and enterprises build, launch, and scale
                digital products through strategic leadership and hands-on execution.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="md:col-span-4">
              <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4">
                Connect
              </p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                  >
                    LinkedIn <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.email}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                  >
                    WhatsApp <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.calendly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                  >
                    Schedule a Call <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Husnain Aslam. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
