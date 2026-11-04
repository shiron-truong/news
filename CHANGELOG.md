# CHANGELOG 

## [v1.50] - 2025-09-22
### Added
- **frontend/components/Analytics.tsx**: tích hợp Analytics (GA4/Plausible).
- **frontend/pages/_app.tsx**: inject Analytics + track pageview.

## [v1.49] - 2025-09-21
### Added
- **FinancialWidget** (VN-Index, HNX, USD, Vàng) + API mock `/api/finance`.

## [v1.48] - 2025-09-21
### Added
- **SearchBar** + trang **/search** (Meilisearch).
- **RelatedArticles** ở cuối trang bài viết.

## [v1.47] - 2025-09-21
### Added
- Sitemap động `pages/sitemap.xml.ts`.
- Workflow CI/CD cho crawler `.github/workflows/crawler-ci.yml`.
- `docs/DEPLOY_CRAWLER.md`.

## [v1.46] - 2025-09-21
### Changed
- UI nâng cao (Tailwind): Header/Hero/Sidebar/ArticleList/Footer.
### Added
- `tailwind.config.js`, `postcss.config.js`, SEO files.

## [v1.45] - 2025-09-21
### Changed
- Crawler dùng Vault + Bearer auth `/auth` → `/ingest`.
### Added
- Service `vault` trong `docker-compose.yml`.
- `docs/VAULT_GUIDE.md`, cập nhật `docs/CRAWLER_GUIDE.md`.

## [v1.44] - 2025-09-21
### Added
- Frontend demo Next.js (Home/Category/Article).
- Python crawler (feedparser) + docker service.

## [v1.43] - 2025-09-21
### Added
- **docs/INVESTOR_PITCH.pptx**.

## [v1.42] - 2025-09-21
### Added
- **docs/INVESTOR_PITCH.pdf**.

## [v1.41] - 2025-09-21
### Added
- **docs/INVESTOR_PITCH.md**.

## [v1.40] - 2025-09-21
### Added
- **docs/PRODUCT_GUIDE.md**.

## [v1.39] - 2025-09-21
### Added
- **docs/RELEASE_GUIDE.md**.
