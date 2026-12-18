import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/jpg/outdoors.jpg";

export const metadata: Metadata = {
  title: "About",
  description:
    "Michael Oderinde is a backend software engineer in Lagos, Nigeria, with a background in QA and materials engineering.",
};

export default function AboutPage() {
  return (
    <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-24">
      <div className="lg:col-span-7">
        <h1 className="drive-in display text-[clamp(4rem,11vw,10.5rem)]">I start with what could break</h1>
        <div className="rise-in mt-10 max-w-[40rem] space-y-5 text-lg sm:text-xl [--d:250ms]">
          <p>
            I’m Michael, a backend software engineer in Lagos. Most of my work sits behind the
            screen: the service that decides whether you’re allowed in, or whether a payment really
            happened.
          </p>
          <p>
            I have a degree in materials science and engineering, and my first software job was in
            QA. That’s where I picked up the habit of writing the failing test first.
          </p>
          <p>
            Since then I’ve worked on publishing software at Wazobia Technologies and built client
            frontends for identity checks and insurance. In my own time I build the services on
            this site, and I’m studying for the AWS Solutions Architect exam.
          </p>
        </div>
        <div className="rise-in mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 [--d:350ms]">
          <Link href="/resume" className="action">
            Read my resume
          </Link>
          <Link href="/projects" className="action-quiet">
            See the work
          </Link>
        </div>
      </div>
      <Image
        src={photo}
        alt="Michael outdoors in a white kaftan"
        sizes="(min-width: 1024px) 38vw, 100vw"
        className="portrait-in h-auto w-full lg:col-span-5 [--d:150ms]"
        priority
      />
    </div>
  );
}
