"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import {
  ArrowRight, ArrowUpRight, ChevronDown, Landmark, LayoutDashboard, Lightbulb,
  Menu, Monitor, Package, Plane, ShieldCheck, ShoppingCart, Ticket, Users,
} from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import ThemeToggle from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";
import styles from "./Navbar.module.css";

const adminLinks = [
  { label: "Overview", path: "/admin", icon: LayoutDashboard },
  { label: "Products", path: "/admin/products", icon: Package },
  { label: "Orders", path: "/admin/orders", icon: ShoppingCart },
  { label: "Tickets", path: "/admin/tickets", icon: Ticket },
  { label: "CRM Leads", path: "/admin/leads", icon: Users },
];

const servicesCategories = [
  {
    title: "Business",
    items: [
      { label: "Govt Tender", path: "/services/govt-tender", icon: Landmark, desc: "Procurement & consultancy" },
      { label: "Solar Panel Service", path: "/services/solar-panel", icon: Lightbulb, desc: "Installation, Repair & Supply" },
    ],
  },
  {
    title: "International",
    items: [
      { label: "Travel Consultation", path: "/services/travel-consultation", icon: Plane, desc: "Visa & travel advisory" },
      { label: "Global Manpower", path: "/services/manpower", icon: Users, desc: "Denmark, Spain, Portugal" },
    ],
  },
];

const techCategories = [
  {
    title: "Core Technology",
    items: [
      { label: "IT Solution", path: "/services/it-solution", icon: Monitor, desc: "Web dev, SEO & infrastructure" },
      { label: "Digital Service", path: "/services/digital-service", icon: Lightbulb, desc: "Digital transformation & E-Commerce" },
      { label: "Cyber Security & Auditing", path: "/services/cyber-security", icon: ShieldCheck, desc: "Pentest & vulnerability audits" },
    ],
  }
];

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Procurement", path: "/services", megaCategories: servicesCategories },
  { label: "Technology", megaCategories: techCategories },
  { label: "Global Presence", path: "/global-presence" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Team", path: "/team" },
  { label: "Contact", path: "/contact" },
];

const focusStyle = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:focus-visible:outline-teal-300";
const activeStyle = cn(styles.active, "bg-teal-50 text-teal-800 dark:bg-teal-400/10 dark:text-teal-200");
const navItemStyle = "flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white xl:px-3";
const panelStyle = "absolute top-full z-10 pt-3 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-top-1 motion-reduce:animate-none";
const panelSurface = cn(styles.panel, "rounded-[18px] p-4 text-slate-950 dark:text-white");
const quoteStyle = cn(styles.quote, "group flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap px-3 text-xs font-bold sm:pl-4 sm:pr-1.5 sm:text-sm");

const matchesPath = (pathname: string, path: string) =>
  pathname === path || (path !== "/" && pathname.startsWith(path + "/"));

const isGroupActive = (pathname: string, link: (typeof navLinks)[number]) =>
  pathname === link.path ||
  link.megaCategories?.some((category) => category.items.some((item) => matchesPath(pathname, item.path)));

function NavbarMenus({ pathname }: { pathname: string }) {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin" || user?.role === "editor";
  const [desktopMenu, setDesktopMenu] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState("");

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const resetMenus = () => {
      setMobileOpen(false);
      setDesktopMenu("");
    };
    desktop.addEventListener("change", resetMenus);
    return () => desktop.removeEventListener("change", resetMenus);
  }, []);

  return (
    <>
      <NavigationMenu.Root
        aria-label="Main navigation"
        className="hidden min-w-0 lg:block"
        value={desktopMenu}
        onValueChange={setDesktopMenu}
      >
        <NavigationMenu.List className="flex items-center gap-1">
          {navLinks.map((link) => (
            <NavigationMenu.Item key={link.label} className="relative">
              {link.megaCategories ? (
                <>
                  <NavigationMenu.Trigger
                    className={cn(navItemStyle, focusStyle, "group data-[state=open]:bg-teal-50 dark:data-[state=open]:bg-teal-400/10", isGroupActive(pathname, link) && activeStyle)}
                  >
                    {link.label}
                    <ChevronDown aria-hidden="true" size={13} className="transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content className={cn(panelStyle, "-left-10")}>
                    <div className={cn(panelSurface, link.megaCategories.length > 1 ? "w-[490px]" : "w-[310px]")}>
                      <div className="flex gap-3 divide-x divide-slate-200 dark:divide-white/10">
                        {link.megaCategories.map((category) => (
                          <div key={category.title} className="min-w-0 flex-1 [&+div]:pl-3">
                            <p className="px-2.5 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-800 dark:text-teal-200">{category.title}</p>
                            {category.items.map((item) => (
                              <NavigationMenu.Link key={item.path} active={pathname === item.path} asChild>
                                <Link href={item.path} className={cn("group/item flex items-start gap-3 rounded-xl p-2.5 hover:bg-slate-50 dark:hover:bg-white/5", focusStyle, matchesPath(pathname, item.path) && activeStyle)}>
                                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-200">
                                    <item.icon aria-hidden="true" size={17} />
                                  </span>
                                  <span className="min-w-0 pt-0.5">
                                    <span className="block text-sm font-semibold">{item.label}</span>
                                    <span className="block text-xs leading-relaxed text-slate-600 dark:text-slate-300">{item.desc}</span>
                                  </span>
                                </Link>
                              </NavigationMenu.Link>
                            ))}
                          </div>
                        ))}
                      </div>
                      {link.path && (
                        <div className="mt-2 flex items-center justify-between gap-3 border-t border-slate-200 px-2.5 pt-2 dark:border-white/10">
                          <NavigationMenu.Link active={pathname === link.path} asChild>
                            <Link href={link.path} className={cn("inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-semibold text-teal-700 dark:text-teal-200", focusStyle)}>
                              View all services <ArrowRight aria-hidden="true" size={14} />
                            </Link>
                          </NavigationMenu.Link>
                          <NavigationMenu.Link active={pathname === "/booking"} asChild>
                            <Link href="/booking" data-home-button="" className={cn(quoteStyle, focusStyle)}>Get a Quote</Link>
                          </NavigationMenu.Link>
                        </div>
                      )}
                    </div>
                  </NavigationMenu.Content>
                </>
              ) : (
                <NavigationMenu.Link active={pathname === link.path} asChild>
                  <Link href={link.path} className={cn(navItemStyle, focusStyle, matchesPath(pathname, link.path) && activeStyle)}>{link.label}</Link>
                </NavigationMenu.Link>
              )}
            </NavigationMenu.Item>
          ))}
          {isAdmin && (
            <NavigationMenu.Item className="relative">
              <NavigationMenu.Trigger aria-label="Admin" className={cn(navItemStyle, focusStyle, matchesPath(pathname, "/admin") && activeStyle)}>
                <LayoutDashboard aria-hidden="true" size={16} />
                <ChevronDown aria-hidden="true" size={12} />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className={cn(panelStyle, "right-0")}>
                <div className={cn(panelSurface, "w-52")}>
                  {adminLinks.map((item) => (
                    <NavigationMenu.Link key={item.path} active={pathname === item.path} asChild>
                      <Link href={item.path} className={cn(navItemStyle, focusStyle, pathname === item.path && activeStyle)}>
                        <item.icon aria-hidden="true" size={16} /> {item.label}
                      </Link>
                    </NavigationMenu.Link>
                  ))}
                </div>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          )}
        </NavigationMenu.List>
      </NavigationMenu.Root>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <Link href="/booking" data-home-button="" aria-current={pathname === "/booking" ? "page" : undefined} className={cn(quoteStyle, focusStyle)}>
          Get a Quote
          <span className={cn(styles.quoteIcon, "hidden size-7 place-items-center sm:grid")}><ArrowUpRight data-home-button-arrow="" aria-hidden="true" size={15} className={pathname === "/" ? undefined : "transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"} /></span>
        </Link>
        <Sheet open={mobileOpen} onOpenChange={(open) => {
          setMobileOpen(open);
          if (!open) setMobileGroup("");
        }}>
          <SheetTrigger asChild>
            <button type="button" aria-label="Open navigation" data-home-control="" className={cn(styles.menuToggle, "grid size-11 place-items-center rounded-xl text-slate-900 dark:text-white lg:hidden", focusStyle)}>
              <Menu aria-hidden="true" size={21} />
            </button>
          </SheetTrigger>
          <SheetContent side="right" aria-describedby={undefined} className={cn(styles.drawer, "z-[60] flex h-dvh w-[min(90vw,380px)] max-w-none flex-col gap-0 p-0 text-slate-950 motion-reduce:animate-none dark:text-white sm:max-w-none")}>
            <SheetTitle className="flex items-center gap-2.5 border-b border-teal-700/15 px-5 py-4 text-base font-bold dark:border-teal-200/15"><BrandMark /> RH International</SheetTitle>
            <nav aria-label="Mobile navigation" className="flex-1 space-y-1 overflow-y-auto overscroll-contain p-3">
              {navLinks.map((link, index) => {
                const rowStyle = "flex min-h-11 w-full items-center justify-between rounded-lg border border-transparent px-3 text-sm font-semibold hover:border-teal-500/20 hover:bg-teal-500/10";
                if (!link.megaCategories) {
                  return (
                    <Link key={link.label} href={link.path} onClick={() => setMobileOpen(false)} aria-current={pathname === link.path ? "page" : undefined} className={cn(rowStyle, focusStyle, matchesPath(pathname, link.path) && activeStyle)}>
                      {link.label}
                    </Link>
                  );
                }
                const expanded = link.label === mobileGroup;
                const id = "rh-mobile-navigation-" + index;
                return (
                  <div key={link.label}>
                    <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setMobileGroup(expanded ? "" : link.label)} className={cn(rowStyle, focusStyle, isGroupActive(pathname, link) && activeStyle)}>
                      {link.label}
                      <ChevronDown aria-hidden="true" size={16} className={cn("transition-transform motion-reduce:transition-none", expanded && "rotate-180")} />
                    </button>
                    <div id={id} hidden={!expanded} className="mb-2 ml-3 border-l border-teal-600/25 pl-2">
                      {link.megaCategories.flatMap((category) => category.items).map((item) => (
                        <Link key={item.path} href={item.path} onClick={() => setMobileOpen(false)} aria-current={pathname === item.path ? "page" : undefined} className={cn("flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm hover:bg-slate-100 dark:hover:bg-white/10", focusStyle, matchesPath(pathname, item.path) && activeStyle)}>
                          <item.icon aria-hidden="true" size={15} /> {item.label}
                        </Link>
                      ))}
                      {link.path && (
                        <Link href={link.path} onClick={() => setMobileOpen(false)} aria-current={pathname === link.path ? "page" : undefined} className={cn("flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-teal-700 dark:text-teal-200", focusStyle)}>
                          All Services <ArrowRight aria-hidden="true" size={14} />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
              {isAdmin && (
                <div className="mt-3 border-t border-slate-200 pt-3 dark:border-white/10">
                  <p className="px-3 pb-1 text-xs font-semibold text-slate-600 dark:text-slate-300">Admin</p>
                  {adminLinks.map((item) => (
                    <Link key={item.path} href={item.path} onClick={() => setMobileOpen(false)} aria-current={pathname === item.path ? "page" : undefined} className={cn(navItemStyle, focusStyle, pathname === item.path && activeStyle)}>
                      <item.icon aria-hidden="true" size={16} /> {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </nav>
            {(pathname === "/" || pathname === "/services" || pathname === "/services/govt-tender" || pathname === "/services/it-solution") && (
              <div className="flex items-center justify-between gap-2 border-t border-slate-200 px-4 py-2 dark:border-white/10 lg:hidden">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Theme</span>
                <ThemeToggle placement="menu" />
              </div>
            )}
            <div className="border-t border-slate-200 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] dark:border-white/10">
              <Link href="/booking" onClick={() => setMobileOpen(false)} className={cn(quoteStyle, focusStyle, "min-h-11")}>
                Get a Quote <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

function BrandMark() {
  return (
    <span className={cn(styles.brandMark, "grid size-8 shrink-0 place-items-center sm:size-10")}>
      <Image src={logo} alt="" sizes="32px" className="size-7 object-contain sm:size-8" />
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname() || "/";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-3">
      <div className={cn(styles.frame, "pointer-events-auto relative mx-auto flex min-h-[60px] max-w-[1280px] items-center justify-between gap-2 px-2 sm:min-h-[64px] sm:px-3 xl:px-4")}>
        <Link href="/" aria-label="RH International home" className={cn(styles.brand, "relative flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg text-[13px] sm:gap-2.5 sm:text-base", focusStyle)}>
          <BrandMark />
          <span className="font-bold tracking-tight text-[#0b1726] dark:text-white">
            RH <span className="font-medium text-slate-700 dark:text-slate-200">International</span>
          </span>
        </Link>
        <NavbarMenus key={pathname} pathname={pathname} />
      </div>
    </header>
  );
}
