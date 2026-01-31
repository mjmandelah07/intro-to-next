"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as Toast from "@radix-ui/react-toast";
import { Button, Flex } from "@radix-ui/themes";
import * as DropdownMenu from "@radix-ui/themes/components/dropdown-menu";
import {
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Search,
  Twitter,
  ArrowRight,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

const PAGES = [
  { label: "useState", href: "/useState" },
  { label: "useEffect", href: "/useEffect" },
  { label: "useContext", href: "/useContext" },
  { label: "useReducer", href: "/useReducer" },
  { label: "useCallback", href: "/useCallback" },
  { label: "useMemo", href: "/useMemo" },
  { label: "useRef", href: "/useRef" },
  { label: "useLayoutEffect", href: "/useLayoutEffect" },
  { label: "useImperativeHandle", href: "/useImperativeHandle" },
  { label: "useDebugValue", href: "/useDebugValue" },
] as const;

type PageLabel = (typeof PAGES)[number]["label"];

export function SiteHeader() {
  const [toastOpen, setToastOpen] = useState(false);
  const [page, setPage] = useState<PageLabel>(PAGES[0].label);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const match = PAGES.find((p) => p.href === pathname);
    if (match) setPage(match.label);
  }, [pathname]);

  useEffect(() => {
    if (!toastOpen) return;
    const t = window.setTimeout(() => setToastOpen(false), 3000);
    return () => window.clearTimeout(t);
  }, [toastOpen]);

  return (
    <Toast.Provider swipeDirection="right">
      <header className="w-full">
        <div className="bg-red-600 text-white/80">
          <div className="mx-auto flex h-10 items-center justify-between px-6 text-xs font-medium">
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>New market Sandigo - California</span>
              </div>
              <span className="px-0.5 text-white/50">/</span>
              <div className="hidden items-center gap-2 sm:flex">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>9.00 am - 5.00 pm</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline">Follow Us:</span>
              <a href="#" className="rounded p-1 text-white/90 hover:bg-white/10 hover:text-white" aria-label="Facebook">
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#" className="rounded p-1 text-white/90 hover:bg-white/10 hover:text-white" aria-label="Twitter">
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#" className="rounded p-1 text-white/90 hover:bg-white/10 hover:text-white" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#" className="rounded p-1 text-white/90 hover:bg-white/10 hover:text-white" aria-label="Instagram">
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="bg-black text-white">
          <div className="mx-auto flex h-20 items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <div className="text-2xl font-extrabold tracking-tight">
                <Image src="https://fresheat-react.vercel.app/assets/img/logo/logoWhite.svg" alt="Swan" width={100} height={100} />
              </div>
            </div>
            <nav className="hidden lg:flex">
              <Flex gap="3" align="center" className="text-sm font-semibold">
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger>
                    <Button variant="soft" size="2" className="bg-black! text-white! hover:bg-black/90! hover:text-white! [&_svg]:text-white!">
                      Home
                      <DropdownMenu.TriggerIcon />
                    </Button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Content size="2">
                    <DropdownMenu.Item shortcut="⌘ 1">Home 1</DropdownMenu.Item>
                    <DropdownMenu.Item shortcut="⌘ 2">Home 2</DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Root>

                <DropdownMenu.Root>
                  <DropdownMenu.Trigger>
                    <Button variant="soft" size="2" className="bg-black! text-white! hover:bg-black/90! hover:text-white! [&_svg]:text-white!">
                      {page}
                      <DropdownMenu.TriggerIcon />
                    </Button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Content size="2">
                    {PAGES.map((p) => (
                      <DropdownMenu.Item
                        key={p.href}
                        shortcut={p.label === "useState" ? "⌘ T" : p.label === "useEffect" ? "⌘ A" : p.label === "useContext" ? "⌘ F" : p.label === "useReducer" ? "⌘ G" : p.label === "useCallback" ? "⌘ H" : p.label === "useMemo" ? "⌘ I" : p.label === "useRef" ? "⌘ J" : p.label === "useLayoutEffect" ? "⌘ K" : p.label === "useImperativeHandle" ? "⌘ L" : "⌘ M"}
                        onSelect={() => {
                          setPage(p.label);
                          router.push(p.href);
                        }}
                      >
                        {p.label}
                      </DropdownMenu.Item>
                    ))}
                  </DropdownMenu.Content>
                </DropdownMenu.Root>
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger>
                    <Button variant="soft" size="2" className="bg-black! text-white! hover:bg-black/90! hover:text-white! [&_svg]:text-white!">
                      Food Menu
                      <DropdownMenu.TriggerIcon />
                    </Button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Content size="2">
                    <DropdownMenu.Item shortcut="⌘ B">Breakfast</DropdownMenu.Item>
                    <DropdownMenu.Item shortcut="⌘ L">Lunch</DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Root>
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger>
                    <Button variant="soft" size="2" className="bg-black! text-white! hover:bg-black/90! hover:text-white! [&_svg]:text-white!">
                      Blog
                      <DropdownMenu.TriggerIcon />
                    </Button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Content size="2">
                    <DropdownMenu.Item shortcut="⌘ G">Blog grid</DropdownMenu.Item>
                    <DropdownMenu.Item shortcut="⌘ P">Blog post</DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Root>
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger>
                    <Button variant="soft" size="2" className="bg-black! text-white! hover:bg-black/90! hover:text-white! [&_svg]:text-white!">
                      Shop
                      <DropdownMenu.TriggerIcon />
                    </Button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Content size="2">
                    <DropdownMenu.Item shortcut="⌘ E">Products</DropdownMenu.Item>
                    <DropdownMenu.Item shortcut="⌘ D">Cart</DropdownMenu.Item>
                    <DropdownMenu.Separator />
                    <DropdownMenu.Item shortcut="⌘ ⌫" color="red">
                      Clear cart
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Root>
                <Dialog.Root>
                  <Dialog.Trigger asChild>
                    <Button variant="soft" size="2" className="bg-black! text-white! hover:bg-black/90! hover:text-white! [&_svg]:text-white!">
                      Contact
                    </Button>
                  </Dialog.Trigger>
                  <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 bg-black/60" />
                    <Dialog.Content className="fixed left-1/2 top-1/2 w-[min(520px,calc(100%-32px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-black p-6 text-white shadow-2xl">
                      <Dialog.Title className="text-lg font-semibold">Contact</Dialog.Title>
                      <Dialog.Description className="mt-2 text-sm text-white/70">Coming soon.</Dialog.Description>
                      <div className="mt-6 flex justify-end">
                        <Dialog.Close className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90">
                          Close
                        </Dialog.Close>
                      </div>
                    </Dialog.Content>
                  </Dialog.Portal>
                </Dialog.Root>
              </Flex>
            </nav>
            <div className="flex items-center gap-3">
              <button type="button" className="hidden rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white lg:inline-flex" aria-label="Search">
                <Search className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => setToastOpen(true)} className="hidden rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 lg:inline-flex">
                Notify me
              </button>
              <button type="button" className="inline-flex items-center gap-3 rounded-xl bg-red-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-red-500">
                ORDER NOW
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-black">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <Toast.Root className="fixed bottom-4 right-4 grid w-[min(380px,calc(100vw-32px))] gap-1 rounded-2xl border border-white/10 bg-black p-4 text-white shadow-2xl" open={toastOpen} onOpenChange={setToastOpen}>
        <Toast.Title className="text-sm font-semibold">Thanks!</Toast.Title>
        <Toast.Description className="text-sm text-white/70">We’ll keep you posted.</Toast.Description>
      </Toast.Root>
      <Toast.Viewport className="fixed bottom-0 right-0 z-50 w-[420px] max-w-full p-4 outline-none" />
    </Toast.Provider>
  );
}
