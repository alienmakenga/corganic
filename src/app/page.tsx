import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteContent } from "@/data/siteContent";

export default function Home() {
  return (
    <main>
      <section id="home" className="relative min-h-[85vh] flex items-center overflow-hidden">
        <Image src="/images/hero.jpg" alt="Organic farm landscape" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <div className="max-w-xl bg-[#F8F7F3]/95 backdrop-blur-sm p-8 rounded-xl shadow-lg">
            <h1 className="text-4xl md:text-5xl font-serif text-[var(--forest)]">ROOTS TO LIFE ORGANIC</h1>
            <p className="mt-3 text-xl text-[var(--brand)]">From Living Soil to Healthy People</p>
            <p className="mt-4 text-[var(--muted)]">Healthy soil. Clean farming. Better food. Healthier communities.</p>
            <div className="mt-6 flex gap-3 flex-wrap">
              <a href="#approach" className="px-6 py-3 rounded-full bg-[var(--forest)] text-white">Explore Our Approach</a>
              <a href="#contact" className="px-6 py-3 rounded-full border border-[var(--forest)] text-[var(--forest)]">Partner With Us</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--brand)] mb-3">About us</p>
            <h2 className="text-4xl font-serif text-[var(--forest)]">Everything begins beneath the surface.</h2>
            <p className="mt-6 text-lg text-[var(--muted)] max-w-xl">Healthy soil drives responsible production—connecting farmers, food systems, and communities. ROOTS TO LIFE is an integrated organic farming and community food value-chain enterprise.</p>
          </div>
          <div className="space-y-4">
            {["Healthy Soil","Responsible Production","Connected Communities"].map(p=>(
              <div key={p} className="p-6 bg-[var(--surface)] rounded-xl border border-[var(--border)] text-[var(--forest)] font-serif">{p}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="py-24 bg-[var(--surface)]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-[var(--forest)]">The Challenge and Our Response</h2>
          <ul className="mt-8 grid md:grid-cols-2 gap-4 text-[var(--muted)]">
            {["Declining soil quality","High input costs","Poorly managed organic waste","Limited organic farming knowledge","Unreliable seedlings","Poultry feed costs","Limited consumer confidence","Difficult farmer-market links"].map(c=> <li key={c} className="p-4 bg-white border border-[var(--border)] rounded">{c}</li>)}
          </ul>
        </div>
      </section>

      <section id="value-chain" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-[var(--forest)]">Our Integrated Value Chain</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {siteContent.valueChain.map(s=>(
              <div key={s.id} className="p-6 border border-[var(--border)] rounded bg-white">
                <span className="text-[var(--brand)] font-mono">{s.number}</span>
                <h3 className="mt-2 text-xl font-serif text-[var(--forest)]">{s.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="py-24 bg-[var(--surface)]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-[var(--forest)]">Products & Services</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {siteContent.products.map(p=>(
              <div key={p.title} className="p-6 bg-white border border-[var(--border)] rounded">
                <h3 className="text-lg font-serif text-[var(--forest)]">{p.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-[var(--forest)]">Our Founding Team</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {siteContent.founders.map(f=>(
              <div key={f.name} className="overflow-hidden rounded-xl border border-[var(--border)] bg-white">
                <div className="relative h-64 w-full">
                  <Image src={f.image} alt={f.name} fill className="object-cover" style={{ objectPosition: f.objectPosition || "center" }} />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-[var(--forest)]">{f.name}</h3>
                  <p className="text-sm text-[var(--muted)]">{f.role}</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{f.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-[var(--surface)]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--brand)] mb-3">Contact us</p>
            <h2 className="text-4xl font-serif text-[var(--forest)]">Let&apos;s grow together.</h2>
            <p className="mt-4 text-[var(--muted)]">Partnerships, sourcing inquiries, and farm visits welcome.</p>
            <ul className="mt-8 space-y-4 text-[var(--muted)]">
              <li className="flex items-center gap-3"><MapPin className="text-[var(--forest)]" size={18} /> Batima, Rweru Sector, Bugesera District, Rwanda</li>
              <li className="flex items-center gap-3"><Phone className="text-[var(--forest)]" size={18} /> <a href="tel:+250786773362" className="hover:underline">+250 786 773 362</a></li>
              <li className="flex items-center gap-3"><Mail className="text-[var(--forest)]" size={18} /> <a href="mailto:hello@rootstolife.rw" className="hover:underline">hello@rootstolife.rw</a></li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-[var(--border)] p-8">
            <form className="space-y-4">
              <input className="w-full p-3 border border-[var(--border)] rounded" placeholder="Name" />
              <input className="w-full p-3 border border-[var(--border)] rounded" placeholder="Email" />
              <select className="w-full p-3 border border-[var(--border)] rounded">
                <option>Partnership</option>
                <option>Products & Sourcing</option>
                <option>General</option>
              </select>
              <textarea className="w-full p-3 border border-[var(--border)] rounded" placeholder="Message" rows={4} />
              <button className="px-6 py-3 rounded-full bg-[var(--forest)] text-white">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-[var(--muted)]">© ROOTS TO LIFE ORGANIC LTD</footer>
    </main>
  );
}
