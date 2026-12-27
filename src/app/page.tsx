import Link from "next/link"

import ExternalLink from "@/components/ExternalLink"
import { SOCIAL_LINKS } from "@/util/constants"

const { Email, GitHub, Linkedin, Twitter } = SOCIAL_LINKS

const internal = "text-link underline"

export default function Page() {
  return (
    <main className="mx-auto max-w-[560px] px-5 py-16 leading-[1.45] md:py-24">
      <h1 className="mb-10">apoorv singh</h1>

      <div className="space-y-4">
        <p>
          When I was 14, I freelanced to pay for Brawl Stars passes, and ended up running a top 15 club in India, top
          300 in the world. Around then I built a Discord bot for COVID awareness. It reached 500,000 users and got
          verified, registered under my dad&apos;s ID because I was too young to hold the account. At 15 I was writing
          languages and compilers in my free time, building websites to track game stats, and Minima, a Go web framework
          that still runs at a few companies.
        </p>
        <p>
          From 16 to 18 I mostly built hardware, in the lab when I should have been in class: a low-cost mini
          ventilator, an exhaust monitor and filter for two-wheelers, and glasses that describe the world to blind
          people in real time. I won two of India&apos;s biggest science fairs, Youth Ideathon and the CBSE National
          Science Exhibition, each with more than 150,000 participants. No one else has placed at both.
        </p>
        <p>
          At 17 I won some of Asia&apos;s biggest Web3 hackathons, Unfold twice among them, built an on-chain identity
          system, and was a Nailwal Fellowship finalist. At 18, instead of college, I built Asta, a Jarvis-style
          assistant. It went viral, made the front page of The Economic Times, and failed.
        </p>
        <p>
          Since then I&apos;ve worked on speech. At Pixa I built the data pipelines behind 500,000 hours of training
          audio and ran post-training for Luna, India&apos;s first speech-to-speech model. At Smallest I&apos;m one of
          the main researchers on Pulse, our speech-to-text, which serves a billion minutes of audio a week; I took one
          deployment from 4 concurrent streams on a GPU to over 150. Now I&apos;m on Hydra, a full-duplex
          speech-to-speech model. Along the way, two papers, at EMNLP and Interspeech.
        </p>
        <p>
          These days I&apos;m in San Francisco on an O-1, brainstorming{" "}
          <Link href="/photos#bench" className={internal}>
            hardware
          </Link>
          . In my free time I{" "}
          <Link href="/photos" className={internal}>
            take photos
          </Link>
          .
        </p>
      </div>

      <p className="mt-10 space-x-3">
        <ExternalLink href={Email}>email</ExternalLink>
        <ExternalLink href={Twitter}>twitter</ExternalLink>
        <ExternalLink href={GitHub}>github</ExternalLink>
        <ExternalLink href={Linkedin}>linkedin</ExternalLink>
      </p>
      <p className="mt-2 text-grey">San Francisco, CA</p>
    </main>
  )
}
