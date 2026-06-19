import { navItems, siteConfig, socials } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="container grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-semibold">{siteConfig.name}</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-center">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-muted-foreground hover:text-foreground">
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex gap-3 md:justify-end">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={social.label}
              className={cn(
                "grid h-11 w-11 place-items-center rounded-xl border transition duration-300 hover:-translate-y-1 hover:shadow-lg",
                social.className
              )}
            >
              <social.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="container mt-8 text-sm text-muted-foreground">Copyright {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
    </footer>
  );
}
