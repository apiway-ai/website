/**
 * YOUR OWN sections — what the person asked for that the library does not have. Write a component
 * here (or in its own file next to this one), register it below, and put `"custom:<name>"` into
 * `home` in site.config.ts where it should stand. It gets the page context: `ctx.config`, `ctx.t`,
 * `ctx.ty` (the typographer — pass every text through it), `ctx.loc`. Use the site's classes
 * (`s-section`, `s-wrap`, `s-h2`, `s-btn`, `s-card`) and CSS variables (`var(--s-primary)`…), so the
 * section follows the style passport. The core (lib/site-core, components/site-core) is not edited.
 * Its texts, pictures and buttons live in site.config.ts → `slots["<name>"]` and are drawn with the Slot
 * helpers, so the person can edit them in Apiway's visual editor (SETUP.md → "Every element is editable").
 * Pictures drawn with `SlotImage` open in the site's viewer by themselves (your own `<img>` — inside a
 * `data-lightbox` element); lists, menus, pop-ups and hints come from `@/components/site-core/Popups`
 * (`Select`, `Menu`, `Modal`, `Tooltip`) — never a native `<select>`, `alert` or `confirm` (SETUP.md №45–49).
 *
 *   import { Section, type Ctx } from "@/components/site-core/bits";
 *   import { SlotText } from "@/components/site-core/slots";
 *   function Calculator({ ctx }: { ctx: Ctx }) { return <Section><SlotText ctx={ctx} k="title" as="h2" className="s-h2" /></Section>; }
 *   export const customSections = { calculator: Calculator };   // slots: { calculator: { title: "…" } }
 */
import type { ComponentType } from "react";

import type { Ctx } from "@/components/site-core/bits";
import { DeckSection } from "@/components/site-core/DeckSection";

// `deck` — a presentation as data (slots.deck.slides): put "custom:deck" into `home` to make the page a scroll deck.
export const customSections: Record<string, ComponentType<{ ctx: Ctx }>> = { deck: DeckSection };
