import { readStore } from "@/lib/store";
import { EnquiryTable } from "@/components/admin/enquiry-table";

export const dynamic = "force-dynamic";

export default function EnquiriesPage() {
  const { enquiries } = readStore();
  return (
    <div>
      <h1 className="display text-3xl font-semibold text-navy-900">
        Enquiries &amp; sales
      </h1>
      <p className="mt-2 text-sm text-muted">
        Every consultation, quote, ELVIXAA viewing, and 3D waitlist signup.
      </p>
      <div className="mt-8">
        <EnquiryTable enquiries={enquiries} />
      </div>
    </div>
  );
}
