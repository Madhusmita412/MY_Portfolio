import { navItems, siteConfig, socials } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="container grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-semibold">{siteConfig.name}</p>
          <p className="mt-3 text-sm text-muted-foreground">Built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, shadcn/ui, Lucide, and Resend.</p>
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
            <a key={social.label} href={social.href} aria-label={social.label} className="grid h-10 w-10 place-items-center rounded-md border hover:text-primary">
              <social.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="container mt-8 text-sm text-muted-foreground">Copyright {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
    </footer>
  );
}
