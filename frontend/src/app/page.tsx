import Link from 'next/link';
import { Frame, Image, Hammer, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: Frame,
    title: 'Çerçeveleme Siparişleri',
    description: 'Galeri, konut ve müze siparişlerini ölçü, profil ve teslim tarihiyle yönetin.',
  },
  {
    icon: Image,
    title: 'Eser Envanteri',
    description: 'Eserleri, medium türünü ve atölye durumunu anlık takip edin.',
  },
  {
    icon: Hammer,
    title: 'Montaj Planı',
    description: 'Saha mesafesi, ekip yükü ve montaj takvimini tek panelden planlayın.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen fp-gallery-bg">
      <header className="border-b border-border/60 bg-card/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="flex items-center gap-2 font-display text-2xl">
            <Frame className="h-6 w-6 text-primary" aria-hidden />
            Frame<span className="text-primary">Pulse</span>
          </span>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Giriş</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Ücretsiz Başla</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                  Gallery Premium — Çerçeve Atölyesi SaaS
                </p>
                <h1 className="font-display text-5xl leading-tight md:text-6xl">
                  Her esere layık çerçeve
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  Siparişler, eser envanteri, montaj planı ve profil stokunu Excel ve kağıt
                  defterinden kurtarın. Türkiye&apos;deki çerçeve atölyeleri ve sanat galerileri için tasarlandı.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button size="lg" asChild>
                    <Link href="/register">
                      Demo Hesabıyla Başla
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/login">Giriş Yap</Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="fp-stat-card space-y-4 p-8">
                  <p className="text-sm text-muted-foreground">Canlı operasyon özeti</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-display text-3xl text-primary">24</p>
                      <p className="text-sm text-muted-foreground">Aktif sipariş</p>
                    </div>
                    <div>
                      <p className="font-display text-3xl text-primary">8</p>
                      <p className="text-sm text-muted-foreground">Bekleyen montaj</p>
                    </div>
                    <div>
                      <p className="font-display text-3xl text-primary">156</p>
                      <p className="text-sm text-muted-foreground">Eser envanterde</p>
                    </div>
                    <div>
                      <p className="font-display text-3xl text-primary">42</p>
                      <p className="text-sm text-muted-foreground">Profil çeşidi</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-card/30 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-center text-3xl md:text-4xl">Atölyeniz için üç temel modül</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article key={feature.title} className="fp-stat-card">
                    <Icon className="h-8 w-8 text-primary" aria-hidden />
                    <h3 className="mt-4 font-display text-xl">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
