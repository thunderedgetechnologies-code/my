import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="eyebrow text-blue-600">404</p>
      <h1 className="display mt-3 text-4xl font-semibold text-navy-900">
        This page is not on the network.
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        The address may have moved. Head home or send an enquiry and we will
        point you to the right service.
      </p>
      <Link href="/" className="mt-8 text-sm font-semibold text-blue-600">
        Back to Thunder Edge
      </Link>
    </div>
  );
}
