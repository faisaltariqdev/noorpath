import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
};

/**
 * WhatsApp anchor. Click tracking is handled once, site-wide, by the
 * document-level listener in TrackingConsent, so this stays a plain link.
 */
export default function WhatsAppLink({ href, children, ...rest }: Props) {
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
