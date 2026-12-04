import Link from "next/link";
import { env } from "@/server/env";

/** Seller and complaints contact for the policy pages. Values come from the environment, never from code. */
export function LegalContact() {
  const e = env();
  return (
    <div className="space-y-1">
      <p>
        Operated by <b>{e.INVOICE_SELLER_NAME}</b>.
      </p>
      {e.INVOICE_SELLER_ADDRESS && <p className="whitespace-pre-line">{e.INVOICE_SELLER_ADDRESS}</p>}
      {e.GRIEVANCE_NAME && <p>Complaints and privacy contact: {e.GRIEVANCE_NAME}</p>}
      {e.CONTACT_EMAIL && (
        <p>
          Email:{" "}
          <a className="link" href={`mailto:${e.CONTACT_EMAIL}`}>
            {e.CONTACT_EMAIL}
          </a>
        </p>
      )}
      {e.CONTACT_PHONE && <p>Phone: {e.CONTACT_PHONE}</p>}
      <p>
        If you have an account, you can also write to us from the{" "}
        <Link className="link" href="/support">
          Support page
        </Link>
        .
      </p>
    </div>
  );
}
