"use client";

import * as Tabs from "@radix-ui/react-tabs";

export function ComponentsShowcase() {
  return (
    <section className="bg-black pb-14 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="text-lg font-semibold tracking-tight">Components</div>

          <Tabs.Root defaultValue="overview" className="mt-5">
            <Tabs.List
              className="inline-flex gap-2 rounded-xl border border-white/10 bg-white/5 p-1"
              aria-label="Components"
            >
              <Tabs.Trigger
                className="rounded-lg px-3 py-2 text-sm text-white/80 outline-none data-[state=active]:bg-white data-[state=active]:text-black"
                value="overview"
              >
                Overview
              </Tabs.Trigger>
              <Tabs.Trigger
                className="rounded-lg px-3 py-2 text-sm text-white/80 outline-none data-[state=active]:bg-white data-[state=active]:text-black"
                value="theme"
              >
                Theme
              </Tabs.Trigger>
              <Tabs.Trigger
                className="rounded-lg px-3 py-2 text-sm text-white/80 outline-none data-[state=active]:bg-white data-[state=active]:text-black"
                value="utilities"
              >
                Utilities
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content className="mt-4 text-sm text-white/70" value="overview">
              Radix gives you accessible primitives you can style any way you want.
            </Tabs.Content>
            <Tabs.Content className="mt-4 text-sm text-white/70" value="theme">
              Radix Themes is a pre-styled layer, but you can also style primitives
              directly with Tailwind.
            </Tabs.Content>
            <Tabs.Content className="mt-4 text-sm text-white/70" value="utilities">
              Build composable UI (menus, dialogs, tabs, toasts) without re-inventing
              accessibility.
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </div>
    </section>
  );
}

