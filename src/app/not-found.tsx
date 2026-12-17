import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 lg:py-32">
      <h1 className="display text-[clamp(4rem,15vw,14rem)]">Wrong stop</h1>
      <p className="mt-6 text-xl">This page doesn’t exist, or it has moved.</p>
      <Link href="/projects" className="action mt-8">
        See the work
      </Link>
    </div>
  );
}
