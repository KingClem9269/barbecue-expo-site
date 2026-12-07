import { TicketMenu } from "./TicketMenu";

/**
 * DesktopTicketButton — Grand Public ticket CTA in the desktop nav.
 *
 * Same solid gold visual as ProTicketButton (consistent design across both
 * audiences). Le clic mène à /billetterie (grand public) ; au survol, un menu
 * déroulant propose Grand Public ou Pro (TicketMenu).
 *
 * Props remain compatible with the legacy CMS data structure (Storyblok
 * exported tickets / tickets_slug) so existing pages don't break.
 */
export function DesktopTicketButton({
  tickets,
  tickets_slug,
}: {
  tickets: string;
  tickets_slug?: string;
  tickets_b2c_label?: string;
  tickets_b2c_slug?: string;
  tickets_b2b_label?: string;
  tickets_b2b_slug?: string;
  tickets_press_label?: string;
  tickets_press_slug?: string;
}) {
  // Default to /billetterie if Storyblok hasn't filled the slug
  const href = tickets_slug && tickets_slug !== "" ? tickets_slug : "/billetterie";
  const label = tickets || "Billetterie";

  return <TicketMenu href={href} label={label} />;
}
