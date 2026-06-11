import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { blogPosts } from '@/lib/blog-data'

export const metadata: Metadata = {
  title: 'Blog | Hungary Wakeboardozás',
  description:
    'Cikkek, útmutatók és tippek a wakeboardozás minden aspektusáról — technikáktól felszerelésig, biztonságtól mentális felkészülésig.',
}

const categories = ['Összes', 'Alapismeretek', 'Technikák', 'Felszerelés', 'Biztonság', 'Felkészülés', 'Történelem', 'Körülmények']

export default function BlogPage() {
  const featured = blogPosts[0]
  const rest = blogPosts.slice(1)

  return (
    <div className="pt-20">
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12 border-b border-border/40">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-8 bg-primary" aria-hidden="true" />
          <span className="text-xs tracking-[0.3em] uppercase text-primary">Tudás &amp; Inspiráció</span>
        </div>
        <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-wide text-foreground text-balance">
          BLOG &amp;<br />CIKKEK
        </h1>
      </div>

      {/* Category filter — decorative, no JS filtering needed for static */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 overflow-x-auto">
        <div className="flex gap-3 min-w-max" role="list" aria-label="Kategóriák">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`px-4 py-1.5 text-xs tracking-[0.15em] uppercase border transition-colors cursor-default ${
                cat === 'Összes'
                  ? 'border-primary text-primary bg-primary/10'
                  : 'border-border/60 text-muted-foreground'
              }`}
              role="listitem"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-32">
        {/* Featured article */}
        <article className="mb-16 group">
          <Link href={`/blog/${featured.slug}`} aria-label={`Olvasd el: ${featured.title}`}>
            <div className="grid lg:grid-cols-2 gap-0 border border-border/60 hover:border-primary/30 overflow-hidden transition-all duration-300">
              <div className="relative h-64 lg:h-auto min-h-72 overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/60 hidden lg:block" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs tracking-[0.2em] uppercase text-primary font-medium bg-background/80 backdrop-blur-sm px-3 py-1 border border-primary/30">
                    {featured.category}
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center bg-card/40 group-hover:bg-card transition-colors duration-300">
                <div className="text-xs tracking-[0.3em] uppercase text-primary/60 mb-4 font-medium">
                  Kiemelt cikk
                </div>
                <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] leading-tight tracking-wide text-foreground mb-5 group-hover:text-primary transition-colors text-balance">
                  {featured.title.toUpperCase()}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8 text-sm">{featured.excerpt}</p>
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  Olvasd el
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </div>
            </div>
          </Link>
        </article>

        {/* Rest of articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post) => (
            <article
              key={post.slug}
              className="group border border-border/60 hover:border-primary/30 bg-card/40 hover:bg-card transition-all duration-300 overflow-hidden"
            >
              <Link href={`/blog/${post.slug}`} aria-label={`Olvasd el: ${post.title}`}>
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="text-xs tracking-[0.15em] uppercase text-primary font-medium bg-background/70 backdrop-blur-sm px-2 py-0.5 border border-primary/20">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-medium text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-snug text-sm">
                    {post.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-primary font-medium">
                    Olvasd el
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
