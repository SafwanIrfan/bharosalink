# BharosaLink — MVP Specification (Banao Express | Coach 264)

## 1. Product Summary
BharosaLink is a zero-friction, link-based micro-escrow and proof-of-delivery trust layer for social commerce (Instagram, WhatsApp, Facebook DMs). A seller creates a protected checkout link in ~15 seconds; the buyer locks payment until delivery; the payout releases on confirmation or freezes automatically on dispute.

> **Demo Note:** Simulated escrow ledger for the 72-hour buildathon — designed to plug into existing payment rails (Raast / JazzCash / Stripe / courier COD).

## 2. Tech Stack (Fast, Free-Tier, Zero Auth Friction)
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS + Lucide Icons
- **State / Persistence:** Client-side state + `localStorage` (with pre-seeded demo deal so judges can jump straight in with zero setup; URL query/hash or simple slug routing for `/deal/[id]`).
- **Deployment:** Vercel (connected to a new public GitHub repo).

## 3. Design Direction
- **Vibe:** Clean, trustworthy fintech (Linear / Stripe-inspired minimalism). High contrast, generous whitespace, crisp typography, subtle status badges.
- **Colors:**
  - Background: `#F8FAFC` (crisp off-white) / Card surface: `#FFFFFF`
  - Primary / Action: `#0F172A` (deep slate)
  - Trust / Locked / Success: `#059669` (emerald)
  - Warning / Pending: `#D97706` (amber)
  - Dispute / Frozen: `#DC2626` (red)
- **Mobile-first responsive:** Judges may open it on either desktop or phone.

## 4. Core User Flows & Screens (Strictly 3 Views)

### View 1: Landing Page (`/`)
- Clean hero with 1-line pitch: **"Buy & sell in DMs without getting scammed."**
- Subline: *"One protected link. Payment locks until delivery. Zero app downloads."*
- **Two clear CTAs:**
  1. **Try Live Demo** (Primary button → opens `/deal/demo-jacket` immediately so judges experience the flow in 1 click).
  2. **Create a Protected Link** (Secondary button → opens View 2).
- Brief 3-step visual strip: `1. Seller creates link` → `2. Buyer locks payment` → `3. Released on delivery`.
- Subtle footer note: *"Simulated escrow flow built for Banao Express — plugs into Raast / JazzCash / courier COD."*

### View 2: Create Deal Link (`/create`)
- Minimal form (no login):
  - Item Name (e.g., *Vintage Denim Jacket*)
  - Price in PKR (e.g., *4500*) — auto-displays a transparent ~2% protection fee breakdown
  - Delivery Window (e.g., *3 days*)
  - Seller Handle (e.g., *@sara.finds.khi*)
  - Item Photo URL or quick preset thumbnail picker (so users/judges don't have to upload a file to test)
- Submitting generates a live shareable route `/deal/[id]` with a **1-click Copy Link** button and **"Open Deal Page"** button.

### View 3: Live Deal Page (`/deal/[id]`) — *The Star of the Show*
- **Pinned Top Bar: Role Switcher (Demo Mode)**
  - `[ Seller View ]` | `[ Buyer View ]` | `[ Reset Demo ]`
  - Lets judges play both Sara and Ali on a single screen in under 30 seconds without needing two devices.
- **Status Progress Stepper:**
  1. `Awaiting Payment` (Pending)
  2. `Payment Locked` (Escrow Held)
  3. `Dispatched` (Courier Proof Attached)
  4. `Completed` (Funds Released) OR `Disputed` (Payout Frozen)
- **Deal Card:**
  - Item photo, title, price, protection fee, total locked.
  - Mini **Seller Trust Badge** (e.g., *"Sara Finds • 14 completed deals • 0 disputes"* — increments live to *15* when a deal completes!).
- **Contextual Actions (changes based on Role + State):**
  - **When `Awaiting Payment`:**
    - *Buyer View:* **"Lock Rs 4,590 in Escrow"** button.
    - *Seller View:* **"Copy Link for Buyer"** button + waiting status.
  - **When `Payment Locked`:**
    - *Seller View:* Form to enter Tracking # / Courier (TCS, PostEx, Trax) + attach dispatch proof image (or click **"Use Sample Receipt"**) → **"Mark as Dispatched"**.
    - *Buyer View:* Shows *"Funds safely locked. Waiting for seller to ship."*
  - **When `Dispatched`:**
    - *Buyer View:* Sees seller's tracking # and dispatch proof photo + two buttons: **"Received & Good (Release Funds)"** (happy path) and **"Report Issue (Freeze Payout)"** (opens quick reason + photo selector).
    - *Seller View:* Shows *"Waiting for buyer confirmation."*
  - **When `Completed`:**
    - Emerald confirmation banner, updated seller trust score, timestamped audit log.
  - **When `Disputed`:**
    - Red frozen-funds banner + **Side-by-Side Evidence Timeline** (Seller's dispatch proof vs. Buyer's issue report) so both sides are transparently logged.
- **Audit Timeline (Bottom of Card):**
  - Every action appends a clean timestamped entry (e.g., `10:42 PM — Ali locked Rs 4,590 in escrow`).

## 5. Build Sequence (Next ~4 Hours)
1. **Hour 1:** Create public GitHub repo, init Next.js + Tailwind, push initial commit, connect to Vercel for live URL.
2. **Hour 2:** Build data model + `localStorage` helper + pre-seeded `demo-jacket` deal.
3. **Hour 3:** Build `/`, `/create`, and `/deal/[id]` with the Role Switcher and complete state machine.
4. **Hour 4:** Polish spacing, mobile layout, micro-transitions, and test every edge case (Reload persistence, Reset Demo, Copy Link).