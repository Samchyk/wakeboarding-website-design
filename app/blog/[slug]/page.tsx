import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { blogPosts } from '@/lib/blog-data'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: `${post.title} | Hungary Wakeboardozás`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  }
}

function renderContent(content: string) {
  const lines = content.trim().split('\n')
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i].trim()

    if (!line) {
      i++
      continue
    }

    if (line.startsWith('**') && line.endsWith('**') && line.length > 4) {
      elements.push(
        <h3 key={i} className="font-display text-2xl tracking-wide text-foreground mt-10 mb-4">
          {line.slice(2, -2).toUpperCase()}
        </h3>
      )
    } else if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2))
        i++
      }
      elements.push(
        <ul key={`ul-${i}`} className="flex flex-col gap-3 mb-6 ml-0" role="list">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-muted-foreground leading-relaxed text-sm">
              <span className="shrink-0 mt-1.5 size-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />
            </li>
          ))}
        </ul>
      )
      continue
    } else {
      const html = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-medium">$1</strong>')
      elements.push(
        <p
          key={i}
          className="text-muted-foreground leading-relaxed mb-5 text-base"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )
    }

    i++
  }

  return elements
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug)
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3)

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-64 lg:h-96 overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="absolute inset-0 flex flex-col justify-end px-6 lg:px-10 pb-10 max-w-4xl mx-auto w-full">
          <Link
            href="/blog"
            className="flex items-center gap-2 text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors mb-6 w-fit"
          >
            <ArrowLeft size={14} />
            Vissza a bloghoz
          </Link>
          <span className="inline-flex w-fit text-xs tracking-[0.2em] uppercase text-primary font-medium bg-background/70 backdrop-blur-sm px-3 py-1 border border-primary/30 mb-4">
            {post.category}
          </span>
          <h1 className="font-display text-[clamp(1.8rem,5vw,4rem)] leading-tight tracking-wide text-foreground text-balance">
            {post.title.toUpperCase()}
          </h1>
        </div>
      </div>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        {/* Lead / excerpt */}
        <p className="text-base lg:text-lg text-foreground/80 leading-relaxed mb-12 pb-12 border-b border-border/40 font-light">
          {post.excerpt}
        </p>

        {/* Body */}
        <div className="max-w-2xl">
          {renderContent(post.content)}
        </div>
      </article>

      {/* Prev / Next navigation */}
      <nav
        className="max-w-4xl mx-auto px-6 lg:px-10 pb-16 border-t border-border/40 pt-12 flex flex-col sm:flex-row justify-between gap-6"
        aria-label="Cikkek közötti navigáció"
      >
        {prevPost ? (
          <Link
            href={`/blog/${prevPost.slug}`}
            className="group flex items-center gap-4 text-left"
            aria-label={`Előző cikk: ${prevPost.title}`}
          >
            <ArrowLeft size={20} className="text-primary group-hover:-translate-x-1 transition-transform shrink-0" />
            <div>
              <div className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Előző cikk</div>
              <div className="text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {prevPost.title}
              </div>
            </div>
          </Link>
        ) : <div />}

        {nextPost ? (
          <Link
            href={`/blog/${nextPost.slug}`}
            className="group flex items-center gap-4 text-right sm:ml-auto"
            aria-label={`Következő cikk: ${nextPost.title}`}
          >
            <div>
              <div className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Következő cikk</div>
              <div className="text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {nextPost.title}
              </div>
            </div>
            <ArrowRight size={20} className="text-primary group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>
        ) : <div />}
      </nav>

      {/* Related */}
      {relatedPosts.length > 0 && (
        <section
          className="max-w-7xl mx-auto px-6 lg:px-10 pb-32 border-t border-border/40 pt-16"
          aria-label="Kapcsolódó cikkek"
        >
          <h2 className="font-display text-3xl tracking-wide text-foreground mb-8">
            KAPCSOLÓDÓ CIKKEK
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((related) => (
              <article
                key={related.slug}
                className="group border border-border/60 hover:border-primary/30 bg-card/40 hover:bg-card transition-all duration-300 overflow-hidden"
              >
                <Link href={`/blog/${related.slug}`} aria-label={`Olvasd el: ${related.title}`}>
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={related.image}
                      alt={related.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-medium text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2 text-sm leading-snug">
                      {related.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-primary font-medium mt-3">
                      Olvasd el
                      <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
