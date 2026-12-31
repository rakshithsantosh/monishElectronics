import Image from "next/image";
import { ExternalLink, Star } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ProofSection() {
  const photos = siteConfig.photos ?? [];
  const reviews = siteConfig.reviews ?? [];

  if (photos.length === 0 && reviews.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="proof-heading"
      className="border-t border-[#D5DCE6] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="proof-heading"
            className="font-heading text-2xl font-extrabold text-[#10141C] sm:text-3xl"
          >
            From the bench and customers
          </h2>
          {siteConfig.googleReviewsUrl ? (
            <a
              href={siteConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1F3BFF] hover:underline"
            >
              <span>See reviews on Google</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>

        {photos.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-xl border border-[#D5DCE6] bg-[#EEF1F5]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="aspect-video w-full object-cover"
                />
                {photo.caption ? (
                  <figcaption className="px-3.5 py-2.5 text-sm text-[#4A5568]">
                    {photo.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        ) : null}

        {reviews.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <blockquote
                key={`${review.author}-${index}`}
                className="rounded-xl border border-[#D5DCE6] bg-[#EEF1F5] p-5"
              >
                <div
                  className="flex items-center gap-1 text-[#10141C]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? "fill-[#FFD23F] text-[#10141C]"
                          : "text-[#D5DCE6]"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-3 text-base text-[#10141C]">{review.text}</p>
                <footer className="mt-3 text-sm font-semibold text-[#4A5568]">
                  {review.author}
                  {review.area ? ` · ${review.area}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
