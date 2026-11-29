import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import ContactSection from '@/components/shared/ContactSection'
import ServiceJsonLd from '@/components/shared/ServiceJsonLd'
import pageData from '@/content/bedrift-skatt-naeringsdrivende.json'

export const metadata: Metadata = {
  title: pageData.meta.title,
  description: pageData.meta.description,
  alternates: { canonical: 'https://advokat-hamar.no/advokat-bedrift/naeringsliv/skatt-naeringsdrivende' },
}

export default function SkattNaeringsdrivendePage() {
  return (
    <>
      <Navigation darkHero />
        <ServiceJsonLd path="/advokat-bedrift/naeringsliv/skatt-naeringsdrivende" title="Skatt for næringsdrivende" topics={pageData.topics} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: pageData.faq.map(item => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          })}}
        />
      <main>
        {/* Hero */}
        <section className="relative bg-navy pt-36 pb-28 px-8 md:px-20 overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] border border-gold/30 rounded-full translate-x-1/2 -translate-y-1/4" />
            <div className="absolute bottom-0 right-40 w-[300px] h-[300px] border border-gold/20 rounded-full" />
          </div>
          <div className="max-w-4xl relative">
            <div className="flex items-center gap-3 text-gold text-xs font-bold uppercase tracking-[0.2em] mb-6">
              <span className="w-10 h-px bg-gold block" />
              {pageData.hero.tag}
            </div>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-bold text-white leading-[1.05] mb-6">
              {pageData.hero.title}{' '}
              <em className="not-italic text-gold">{pageData.hero.titleEmphasis}</em>
            </h1>
            <p className="text-white/65 text-lg leading-relaxed max-w-2xl mb-10">
              {pageData.hero.body}
            </p>
            <a
              href="/kontakt"
              className="inline-flex items-center gap-2 bg-gold text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-gold-dark hover:shadow-gold transition-all duration-300"
            >
              Ta kontakt
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </section>

        {/* Stats bar */}
        <section className="bg-cream border-b border-gold/15">
          <div className="max-w-6xl mx-auto px-8 md:px-20 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {pageData.stats.map((s) => (
              <div key={s.label} className="text-center">
                <span className="font-serif text-[2rem] font-bold text-navy block leading-none">{s.num}</span>
                <span className="text-gray-500 text-xs uppercase tracking-widest mt-2 block">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Intro */}
        <section className="py-20 px-8 md:px-20 bg-white border-b border-gray-100">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 text-gold text-xs font-bold uppercase tracking-[0.2em] mb-5">
              <span className="w-10 h-px bg-gold block" />
              {pageData.intro.tag}
            </div>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.75rem)] font-bold text-navy leading-tight mb-6">
              {pageData.intro.title}
            </h2>
            <div className="space-y-4">
              {pageData.intro.paragraphs.map((p, i) => (
                <p key={i} className="text-gray-500 text-lg leading-relaxed">{p}</p>
              ))}
              <p className="text-gray-500 text-lg leading-relaxed">
                {pageData.crossLink.prefix}{' '}
                <a href={pageData.crossLink.href} className="text-gold hover:text-gold-dark underline underline-offset-2 transition-colors">{pageData.crossLink.linkText}</a>
              </p>
            </div>
          </div>
        </section>

        {/* Topics */}
        <section className="py-24 px-8 md:px-20 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-5 mb-10">
              <span className="w-1 h-8 bg-gold rounded-full flex-shrink-0" />
              <h2 className="font-serif text-[1.75rem] font-bold text-navy">Aktuelle problemstillinger</h2>
              <span className="flex-1 h-px bg-gray-100" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {pageData.topics.map((topic, idx) => (
                <div
                  key={topic.name}
                  className="group bg-cream rounded-2xl p-8 border border-transparent hover:border-gold hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(201,168,76,0.12)] transition-all duration-300 relative overflow-hidden cursor-default"
                >
                  <span className="absolute top-3 right-5 font-serif text-[4.5rem] font-bold text-navy/5 select-none leading-none group-hover:text-gold/10 transition-colors duration-300">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="w-8 h-1 bg-gold rounded-full mb-5 group-hover:w-12 transition-all duration-300" />
                  <h3 className="font-serif text-xl font-bold text-navy mb-3 relative">{topic.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed relative">{topic.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related article */}
        <section className="py-14 px-8 md:px-20 bg-cream border-t border-gray-100">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-5">Les også</p>
            <Link href="/artikler/nye-skatteregler-aksjeselskaper-2026" className="group flex items-center justify-between bg-white rounded-2xl p-7 border border-gray-100 hover:border-gold hover:shadow-soft transition-all duration-300">
              <div>
                <p className="text-xs text-gray-400 mb-1">Artikkel · Mars 2026</p>
                <h3 className="font-serif text-lg font-bold text-navy group-hover:text-gold transition-colors">Nye skatteregler for aksjeselskaper i 2026</h3>
                <p className="text-gray-500 text-sm mt-1">En oversikt over de viktigste endringene i skattereglene som påvirker norske aksjeselskaper.</p>
              </div>
              <span className="text-gold font-semibold text-sm flex-shrink-0 ml-6 group-hover:translate-x-1 transition-transform">Les mer →</span>
            </Link>
          </div>
        </section>


        {/* FAQ */}
        <section className="py-24 px-8 md:px-20 bg-cream border-b border-gold/15">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 text-gold text-xs font-bold uppercase tracking-[0.2em] mb-5">
              <span className="w-10 h-px bg-gold block" />
              Ofte stilte spørsmål
            </div>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.75rem)] font-bold text-navy leading-tight mb-10">
              Spørsmål om skatt for næringsdrivende
            </h2>
            <div className="space-y-4">
              {pageData.faq.map((item, i) => (
                <details key={i} className="group bg-white rounded-2xl border border-gray-100 hover:border-gold/40 transition-colors duration-300">
                  <summary className="flex items-center justify-between gap-4 px-8 py-6 cursor-pointer list-none">
                    <h3 className="font-serif text-lg font-bold text-navy group-open:text-gold transition-colors duration-200">{item.question}</h3>
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cream flex items-center justify-center text-gold group-open:rotate-45 transition-transform duration-300">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </span>
                  </summary>
                  <p className="px-8 pb-6 text-gray-500 leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        {/* CTA strip */}
        <section className="bg-navy py-20 px-8 md:px-20">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-white mb-2">
                {pageData.cta.title}
              </h2>
              <p className="text-white/55 leading-relaxed">
                {pageData.cta.body}
              </p>
            </div>
            <a
              href="/kontakt"
              className="flex-shrink-0 inline-flex items-center gap-2 border-2 border-gold text-gold px-8 py-4 rounded-full font-semibold text-sm hover:bg-gold hover:text-white transition-all duration-300 whitespace-nowrap"
            >
              Kontakt oss →
            </a>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
