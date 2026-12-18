/**
 * A template remounts on every navigation, so its animations replay per page:
 * the yellow "bus" crosses the screen and the new page is revealed behind it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bus" aria-hidden="true">
        <div className="stripes absolute inset-x-0 bottom-[18%] h-10 [--stripe:var(--color-ink)]" />
      </div>
      <div className="page-in">{children}</div>
    </>
  );
}
