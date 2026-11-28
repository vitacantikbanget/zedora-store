# ZEDORA — Future Development Roadmap

> **Current Stage:** Phase 1 — Static Frontend & Client-Side Manual Ordering Only.  
> No database, backend API, authentication, or automated payment gateway is connected in this release.

---

## Phase 2 — Backend & Database Integration

- Connect a primary relational database (e.g., PostgreSQL / Supabase) for live catalog, packages, and order logging.
- Persist customer order submissions with server-generated order IDs replacing temporary `ZD-XXXXXX` client references.
- Add role-gated admin authentication and product catalog management (CRUD, pricing updates, slot availability toggles).
- Support optional customer account views for tracking commission stages.

## Phase 3 — Business Operations & Delivery

- Admin order review queue with confirmation workflows and manual QRIS verification logs.
- Secure digital file delivery pipeline (signed expiring download links upon seller approval).
- Automated status notifications across Discord webhooks, email, or WhatsApp business alerts.

## Phase 4 — Advanced Commerce

- Optional payment gateway integration (QRIS dynamic settlement / local e-wallets) with webhook reconciliation.
- Instant automated checkout for fixed-price ready-made digital packs alongside manual custom commissions.
- Multi-currency localization (IDR / USD) and creator licensing verification portal.
