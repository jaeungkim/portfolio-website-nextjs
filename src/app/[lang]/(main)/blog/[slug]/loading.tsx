export default function Loading() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-3xl motion-safe:animate-pulse"
    >
      <div className="mb-4 h-10 w-2/3 rounded-md bg-muted" />
      <div className="mb-8 h-5 w-40 rounded-md bg-muted" />
      <div className="mb-6 h-7 w-1/2 rounded-md bg-muted" />
      <div className="mb-8 h-5 w-1/3 rounded-md bg-muted" />
      <div className="mx-auto aspect-[4/3] max-w-lg rounded-md bg-muted" />
    </div>
  );
}
