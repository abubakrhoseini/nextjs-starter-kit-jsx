"use client";

export default function Error({ reset }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-6 text-center">
      <h2 className="text-2xl font-bold">Something went wrong!</h2>

      <p className="mt-3 text-sm text-foreground/60">
        An unexpected error occurred. Please try again.
      </p>

      <button
        onClick={reset}
        className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
      >
        Try again
      </button>
    </div>
  );
}