import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { photos, workshop, type Photo } from "@/content/photos"

export const metadata: Metadata = { title: "photos" }

function List({ items }: { items: Photo[] }) {
  return (
    <div className="space-y-8">
      {items.map(photo => (
        <figure key={photo.src}>
          <a href={photo.src} target="_blank" rel="noopener noreferrer">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 600px) 560px, 100vw"
              className="block h-auto w-full"
            />
          </a>
          <figcaption className="mt-1 text-[14px] text-grey">{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export default function Photos() {
  return (
    <main className="mx-auto max-w-[560px] px-5 py-16 leading-[1.45] md:py-24">
      <p className="mb-10">
        <Link href="/" className="text-link underline">
          apoorv singh
        </Link>{" "}
        / photos
      </p>

      <p className="mb-6">San Francisco, mostly.</p>
      <List items={photos} />

      <h2 id="bench" className="mb-6 mt-16 scroll-mt-8">
        Making things.
      </h2>
      <List items={workshop} />
    </main>
  )
}
