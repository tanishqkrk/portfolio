import Link from "next/link";
import Footer from "@/components/Footer";

const MAIL =
  "https://mail.google.com/mail/u/0/#inbox?compose=jrjtWvNBfbDDHHzMjzkZmkqQfBbKvWrrPbkBXjbcdfnlFhqhFSsbzgDKMnDNrlSVNffTPBrT";

export default function Home() {
  return (
    <>
      <h1 className="mt-[0.5em] text-[1.6em] font-semibold tracking-tight text-ink">
        Tanishq Kaushal
      </h1>
      <p className="mt-[0.25em] text-[0.875em] text-muted">
        📍 Currently in New Delhi, IN
      </p>

      <div className="mt-[1.5em] space-y-[1.1em]">
        <p>
          Self-taught software engineer living in India. Currently building at{" "}
          <a
            className="link"
            href="https://www.asymmetri.in/"
            target="_blank"
            rel="noreferrer"
          >
            Asymmetri
          </a>{" "}
          and hacking on side projects like{" "}
          <a
            className="link"
            href="https://ace-dun-nine.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            Ace
          </a>
          .
        </p>

        <p>
          You can{" "}
          <a className="link" href="/resume.pdf" target="_blank">
            download my CV
          </a>{" "}
          or{" "}
          <Link className="link" href="/work">
            read about my work
          </Link>
          .
        </p>

        <p>
          My expertise spans the entire web stack. If it runs in a browser, I
          can build it. I bring ambitious ideas to life with technical depth, an
          eye for design, and an uncompromising attention to detail.
        </p>

        <p>
          When I&apos;m not building, I practice boxing, lifting weights and
          going on jogs to keep up with my unhealthy caffeine habits. I also
          like solving Rubik&apos;s cubes, math quizzes, and playing Chess &
          Clash of Clans
          <sup>1</sup>.
        </p>

        <p>
          Have an idea for a project? –{" "}
          <a className="link" href={MAIL} target="_blank" rel="noreferrer">
            get in touch
          </a>
          .
        </p>
      </div>

      <Footer>
        <p>
          <sup>1</sup> Town Hall 15, if you were wondering.
        </p>
      </Footer>
    </>
  );
}
