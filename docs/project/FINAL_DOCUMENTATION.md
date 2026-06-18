# FramePulse — Final Documentation

## Özet

FramePulse, çiçekçi ve etkinlik floristik stüdyoları için operasyon SaaS platformudur.

## Demo

- E-posta: demo@istanbulcerceveatolyesi.com
- Şifre: demo123456

## Artefakt

`project-artifacts/framepulse/`

## Kuyruk

`projects/project-queue/framepulse.json`

## API Modülleri

| Modül | Endpoint | Açıklama |
|-------|----------|----------|
| Orders | /api/orders | Çiçek siparişleri |
| Stems | /api/artworks | Stok lotları |
| Deliveries | /api/installations | Teslimat planı |
| Workshops | /api/assemblies | Düzenleme atölyeleri |
| Varieties | /api/mouldings | Çiçek çeşit kataloğu |

## Tasarım

Premium Botanical — Playfair Display + Source Sans 3, moss #2D5A4A, sidebar navigasyon.

## Deploy

PR merge → provision-new-project.yml → gorkemkyolai0666/framepulse → CI provision.
