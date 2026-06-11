'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { blogPosts } from '@/lib/blog-data'

export function BlogPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const preview = blogPosts.slice(0, 3)

  return (
    <section id="blog-preview" className="py-24 lg:py-36 bg-card/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10" ref={ref}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-primary" aria-hidden="true" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary">10</span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-wide text-balance">
              BLOG &amp;<br />CIKKEK
            </h2>
          </div>
          <Link
            href="/blog"
            className="group flex items-center gap-3 text-sm tracking-widest uppercase text-primary hover:text-foreground transition-colors"
          >
            Összes cikk
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {preview.map((post, i) => (
            <article
              key={post.slug}
              className="group border border-border/60 hover:border-primary/30 bg-card/40 hover:bg-card transition-all duration-300 overflow-hidden"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`,
              }}
            >
              <Link href={`/blog/${post.slug}`} aria-label={`Olvasd el: ${post.title}`}>
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="p-6">
                  <div className="text-xs tracking-[0.2em] uppercase text-primary mb-2 font-medium">
                    {post.category}
                  </div>
                  <h3 className="font-medium text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-primary font-medium">
                    Olvasd el
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
