"""
Build ohp-marketing-strategy.pdf — tactical 90-day Lebanon launch plan.
Run from project root:  python scripts/build-marketing-pdf.py
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle,
    KeepTogether, ListFlowable, ListItem, HRFlowable,
)

# -------- ohp brand palette --------
BRAND      = HexColor("#12B76A")  # green
BRAND_DARK = HexColor("#027A48")
BRAND_BG   = HexColor("#ECFDF3")
INK_900    = HexColor("#101828")
INK_700    = HexColor("#344054")
INK_500    = HexColor("#667085")
INK_200    = HexColor("#E4E7EC")
INK_50     = HexColor("#F9FAFB")
AMBER      = HexColor("#F59E0B")

# -------- styles --------
base = getSampleStyleSheet()
styles = {
    "wordmark": ParagraphStyle(
        "wordmark", parent=base["Title"], fontName="Helvetica-Bold",
        fontSize=64, leading=64, textColor=INK_900, alignment=TA_CENTER, spaceAfter=4),
    "tagline": ParagraphStyle(
        "tagline", parent=base["Normal"], fontName="Helvetica",
        fontSize=14, leading=20, textColor=INK_500, alignment=TA_CENTER, spaceAfter=24),
    "covertitle": ParagraphStyle(
        "covertitle", parent=base["Normal"], fontName="Helvetica-Bold",
        fontSize=22, leading=28, textColor=BRAND_DARK, alignment=TA_CENTER, spaceAfter=8),
    "coverbody": ParagraphStyle(
        "coverbody", parent=base["Normal"], fontName="Helvetica",
        fontSize=11, leading=17, textColor=INK_500, alignment=TA_CENTER),
    "h1": ParagraphStyle(
        "h1", parent=base["Heading1"], fontName="Helvetica-Bold",
        fontSize=22, leading=26, textColor=INK_900, spaceBefore=10, spaceAfter=10),
    "h2": ParagraphStyle(
        "h2", parent=base["Heading2"], fontName="Helvetica-Bold",
        fontSize=14, leading=18, textColor=BRAND_DARK, spaceBefore=14, spaceAfter=6),
    "h3": ParagraphStyle(
        "h3", parent=base["Heading3"], fontName="Helvetica-Bold",
        fontSize=11, leading=15, textColor=INK_900, spaceBefore=8, spaceAfter=3),
    "body": ParagraphStyle(
        "body", parent=base["BodyText"], fontName="Helvetica",
        fontSize=10, leading=15, textColor=INK_700, spaceAfter=6),
    "bodylite": ParagraphStyle(
        "bodylite", parent=base["BodyText"], fontName="Helvetica",
        fontSize=9.5, leading=14, textColor=INK_500, spaceAfter=4),
    "bullet": ParagraphStyle(
        "bullet", parent=base["BodyText"], fontName="Helvetica",
        fontSize=10, leading=14, textColor=INK_700, leftIndent=10, spaceAfter=2),
    "quote": ParagraphStyle(
        "quote", parent=base["BodyText"], fontName="Helvetica-Oblique",
        fontSize=10.5, leading=15, textColor=INK_700, leftIndent=12, rightIndent=12,
        spaceBefore=4, spaceAfter=10, borderColor=BRAND, borderPadding=8, borderWidth=0),
    "kpi": ParagraphStyle(
        "kpi", parent=base["Normal"], fontName="Helvetica-Bold",
        fontSize=22, leading=24, textColor=BRAND_DARK, alignment=TA_CENTER),
    "kpilbl": ParagraphStyle(
        "kpilbl", parent=base["Normal"], fontName="Helvetica",
        fontSize=8.5, leading=10, textColor=INK_500, alignment=TA_CENTER),
    "section_num": ParagraphStyle(
        "section_num", parent=base["Normal"], fontName="Helvetica-Bold",
        fontSize=10, leading=12, textColor=BRAND, spaceAfter=2),
    "footer": ParagraphStyle(
        "footer", parent=base["Normal"], fontName="Helvetica",
        fontSize=8, leading=10, textColor=INK_500, alignment=TA_CENTER),
}

# -------- helpers --------
def bullets(items, sty="bullet"):
    flow = []
    for it in items:
        flow.append(Paragraph(f"&bull;&nbsp;&nbsp;{it}", styles[sty]))
    return flow

def highlight_box(text):
    tbl = Table([[Paragraph(text, styles["body"])]], colWidths=[170*mm])
    tbl.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,-1), BRAND_BG),
        ("BOX", (0,0), (-1,-1), 0, BRAND),
        ("LEFTPADDING", (0,0), (-1,-1), 14),
        ("RIGHTPADDING", (0,0), (-1,-1), 14),
        ("TOPPADDING", (0,0), (-1,-1), 12),
        ("BOTTOMPADDING", (0,0), (-1,-1), 12),
        ("LINEBEFORE", (0,0), (0,-1), 3, BRAND),
    ]))
    return tbl

def section_header(num, title):
    return [
        Paragraph(f"SECTION {num:02d}", styles["section_num"]),
        Paragraph(title, styles["h1"]),
        HRFlowable(width="20%", thickness=2, color=BRAND, spaceBefore=2, spaceAfter=12, hAlign="LEFT"),
    ]

def data_table(rows, col_widths, header=True):
    tbl = Table(rows, colWidths=col_widths, repeatRows=1 if header else 0)
    style = [
        ("FONTNAME", (0,0), (-1,-1), "Helvetica"),
        ("FONTSIZE", (0,0), (-1,-1), 9),
        ("TEXTCOLOR", (0,0), (-1,-1), INK_700),
        ("LEFTPADDING", (0,0), (-1,-1), 8),
        ("RIGHTPADDING", (0,0), (-1,-1), 8),
        ("TOPPADDING", (0,0), (-1,-1), 7),
        ("BOTTOMPADDING", (0,0), (-1,-1), 7),
        ("VALIGN", (0,0), (-1,-1), "TOP"),
        ("ROWBACKGROUNDS", (0,1), (-1,-1), [white, INK_50]),
        ("LINEBELOW", (0,0), (-1,-1), 0.4, INK_200),
    ]
    if header:
        style += [
            ("BACKGROUND", (0,0), (-1,0), INK_900),
            ("TEXTCOLOR", (0,0), (-1,0), white),
            ("FONTNAME", (0,0), (-1,0), "Helvetica-Bold"),
            ("FONTSIZE", (0,0), (-1,0), 9.5),
        ]
    tbl.setStyle(TableStyle(style))
    return tbl

def kpi_card(value, label):
    inner = Table(
        [[Paragraph(value, styles["kpi"])], [Paragraph(label, styles["kpilbl"])]],
        colWidths=[35*mm], rowHeights=[18*mm, 8*mm],
    )
    inner.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,-1), white),
        ("BOX", (0,0), (-1,-1), 0.5, INK_200),
        ("VALIGN", (0,0), (-1,-1), "MIDDLE"),
    ]))
    return inner

# -------- page header / footer --------
def page_decorations(canvas, doc):
    canvas.saveState()
    w, h = A4
    # header bar (skip cover)
    if doc.page > 1:
        canvas.setFillColor(BRAND)
        canvas.rect(0, h - 6, w, 6, fill=1, stroke=0)
        canvas.setFont("Helvetica-Bold", 9)
        canvas.setFillColor(INK_900)
        canvas.drawString(20*mm, h - 20, "ohp")
        canvas.setFont("Helvetica", 8.5)
        canvas.setFillColor(INK_500)
        canvas.drawRightString(w - 20*mm, h - 20, "Marketing strategy / 90-day Lebanon launch")
        # footer
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(INK_500)
        canvas.drawString(20*mm, 12*mm, "Confidential / Founder edition")
        canvas.drawRightString(w - 20*mm, 12*mm, f"Page {doc.page - 1}")
    canvas.restoreState()

# -------- build story --------
story = []

# COVER ------------------------------------------------------------------
story.append(Spacer(1, 60*mm))
story.append(Paragraph("ohp", styles["wordmark"]))
story.append(HRFlowable(width="22%", thickness=3, color=BRAND, spaceBefore=4, spaceAfter=18, hAlign="CENTER"))
story.append(Paragraph("Sell anything, from one link.", styles["tagline"]))
story.append(Spacer(1, 40*mm))
story.append(Paragraph("Marketing Strategy", styles["covertitle"]))
story.append(Paragraph("90-day Lebanon launch plan &middot; from zero to 500 stores", styles["coverbody"]))
story.append(Spacer(1, 80*mm))
story.append(Paragraph("Prepared for the founder &middot; 2026", styles["footer"]))
story.append(PageBreak())

# EXEC SUMMARY -----------------------------------------------------------
story += section_header(1, "Executive summary")
story.append(Paragraph(
    "ohp helps any small business in Lebanon &mdash; bakeries, salons, freelancers, "
    "creators &mdash; spin up a beautiful storefront or booking page in 60 seconds, take orders "
    "through WhatsApp, Instagram, Facebook or TikTok, and get paid via Whish Money. "
    "Zero code. Zero fees on the free tier. Built mobile-first for the way Lebanese people actually shop and chat.",
    styles["body"]))
story.append(Spacer(1, 8))
story.append(highlight_box(
    "<b>The one-liner:</b> Take App for the MENA region, in Arabic &amp; English, "
    "with Whish Money built in &mdash; so any Lebanese seller can run a real business from one link."))
story.append(Spacer(1, 14))
story.append(Paragraph("The play (in one paragraph)", styles["h2"]))
story.append(Paragraph(
    "Win Lebanon first by going embarrassingly hands-on: walk into 50 small businesses in Achrafieh, "
    "Hamra, Mar Mikhael, Jounieh and Tripoli; build their store for them on the spot; capture the "
    "before/after on Reels; turn those Reels into proof. Stack a free product, a viral &ldquo;Made with ohp&rdquo; "
    "footer on every storefront, and a creator referral program. By day 90: 500 stores live, 30+ paying.",
    styles["body"]))
story.append(Spacer(1, 12))
story.append(Paragraph("North-star metric", styles["h2"]))
story.append(Paragraph(
    "<b>Weekly Active Sellers</b> &mdash; sellers who received at least one order in the last 7 days. "
    "It captures real usage, predicts subscription conversion, and is the only number a small-business owner "
    "actually cares about.",
    styles["body"]))
story.append(PageBreak())

# POSITIONING ------------------------------------------------------------
story += section_header(2, "Brand positioning")
story.append(Paragraph("Who we are", styles["h2"]))
story.append(Paragraph(
    "ohp is a friendly, opinionated, beautifully designed storefront for the small Lebanese business that "
    "lives on a phone. We are <b>not</b> a Shopify clone, an enterprise SaaS, or a freelancer marketplace. "
    "We are the missing piece between &ldquo;DM me to order&rdquo; and a real online business.",
    styles["body"]))

story.append(Paragraph("Three pillars", styles["h2"]))
data_table([
    ["Pillar", "What it means", "How we prove it"],
    ["Fast", "Live storefront in 60 seconds, no design skill needed.",
     "Onboarding wizard with live preview; setup timer visible to the seller."],
    ["Honest", "Free forever on the starter plan. No fine print, no per-sale fees.",
     "Pricing page shows the math; founder posts publicly when we hit milestones."],
    ["Local", "WhatsApp + Whish + Arabic, designed for how MENA actually shops.",
     "Buyer checkout opens WhatsApp pre-filled; Arabic toggle one click; Whish QR on receipts."],
], col_widths=[28*mm, 65*mm, 77*mm])

story.append(Paragraph("Voice &amp; tone", styles["h2"]))
story += bullets([
    "<b>Warm, never corporate.</b> &ldquo;Your shop, your rules.&rdquo; not &ldquo;Empowering merchants.&rdquo;",
    "<b>Concrete, never vague.</b> Real numbers, real stores, real founders.",
    "<b>Bilingual by default.</b> Every public-facing asset has an Arabic version, not a translation.",
    "<b>Show, don't tell.</b> A 12-second Reel of a real bakery taking an order beats any feature list.",
])

story.append(Paragraph("Taglines (rotate, test, keep what works)", styles["h2"]))
story += bullets([
    "&ldquo;Sell anything, from one link.&rdquo;",
    "&ldquo;Your store, your rules. No code.&rdquo;",
    "&ldquo;From WhatsApp to checkout in one tap.&rdquo;",
    "Arabic: &ldquo;&#1605;&#1578;&#1580;&#1585;&#1603; &#1605;&#1606; &#1585;&#1575;&#1576;&#1591; &#1608;&#1575;&#1581;&#1583;.&rdquo;",
])
story.append(PageBreak())

# PERSONAS ---------------------------------------------------------------
story += section_header(3, "Target personas")
story.append(Paragraph(
    "We sell to four specific people. Every Reel, every cold DM, every landing page block "
    "should speak to one of them, by name.",
    styles["body"]))
story.append(Spacer(1, 4))

personas = [
    ("Mira, 28 &mdash; the home baker (Achrafieh)",
     "Runs a tiny cake business from her kitchen. Takes orders in DMs and WhatsApp groups, "
     "loses some, forgets others. Calculates totals on a calculator. Hates &ldquo;tech stuff.&rdquo;",
     "Build her a storefront in 5 minutes. She shares the link in her bio and stops typing prices into DMs."),
    ("Ali, 35 &mdash; the salon owner (Hamra)",
     "Books haircuts via Instagram DM. Double-bookings happen weekly. Wants a deposit system "
     "to cut no-shows. Uses Whish for everything.",
     "Booking page with time slots, Whish deposit at checkout, WhatsApp confirmation."),
    ("Yara, 24 &mdash; the creator (Jounieh)",
     "Sells handmade jewelry on IG to a small but loyal following. Uses Linktree. "
     "Hates how impersonal Shopify feels.",
     "A storefront that <i>looks</i> like her brand. Lives in her IG bio, ships locally with OMT."),
    ("Hassan, 40 &mdash; the juice shop owner (Tripoli)",
     "Runs a small juice shop. Delivery is via WhatsApp + a paid runner. Toters take 30% of any order.",
     "ohp gives him his own ordering link, no commission. Whish at the door."),
]
for name, situation, fit in personas:
    story.append(Paragraph(name, styles["h3"]))
    story.append(Paragraph(f"<b>Day-to-day:</b> {situation}", styles["body"]))
    story.append(Paragraph(f"<b>Why ohp wins:</b> {fit}", styles["body"]))
    story.append(Spacer(1, 4))
story.append(PageBreak())

# CHANNELS ---------------------------------------------------------------
story += section_header(4, "Channels &mdash; organic, paid, community")
story.append(Paragraph("Organic (do this first &mdash; it's free and most powerful)", styles["h2"]))
story += bullets([
    "<b>In-person hustle:</b> Walk into 5 small businesses per week. Offer to build their store for free, on the spot, on your laptop. Record consent &mdash; you'll use the footage.",
    "<b>Instagram Reels (3-5 per week):</b> Each is a real Lebanese seller, 12-25 seconds, with their actual store on screen. End frame is the storefront URL.",
    "<b>TikTok (cross-post + native):</b> Same Reels, plus &ldquo;day in the life of running a Lebanese small business&rdquo; founder POV.",
    "<b>Threads / X:</b> Founder builds in public &mdash; weekly numbers, what's broken, what's working.",
    "<b>SEO seed pages:</b> &ldquo;Online store for Lebanese bakery&rdquo;, &ldquo;Booking system Lebanon&rdquo;, &ldquo;Whish Money checkout&rdquo;. Each ranks fast because almost nobody is writing it.",
])

story.append(Paragraph("Paid (only when organic is generating leads consistently)", styles["h2"]))
data_table([
    ["Platform", "Monthly cap", "What to run", "Audience"],
    ["Instagram + FB", "$150", "Boost the 3 best organic Reels.", "LB, 22-45, small biz owners, IG shoppers."],
    ["TikTok", "$100", "Single ad: a 15s &ldquo;build a store with me&rdquo;.", "LB &amp; diaspora, 18-35."],
    ["Google Search", "$50", "Exact-match: &ldquo;take orders whatsapp lebanon&rdquo;.", "Intent buyers searching for solutions."],
], col_widths=[32*mm, 22*mm, 64*mm, 52*mm])
story.append(Paragraph(
    "<i>Total paid budget month 1-2: ~$300. Scale only what beats $5 per signup.</i>",
    styles["bodylite"]))

story.append(Paragraph("Community (the moat)", styles["h2"]))
story += bullets([
    "<b>WhatsApp group &mdash; &ldquo;ohp sellers Lebanon&rdquo;.</b> 30 founding sellers, you in the chat answering DMs personally.",
    "<b>Monthly Beirut meetup.</b> Coffee at a Mar Mikhael cafe, 8-15 sellers, free product feedback session.",
    "<b>Discord/Telegram (later).</b> Once the WhatsApp group hits 100, graduate to a structured community with channels (pricing tips, design help, tax q&amp;a).",
])
story.append(PageBreak())

# 90-DAY PLAN ------------------------------------------------------------
story += section_header(5, "90-day launch plan")
story.append(Paragraph("Phase 1 &mdash; Foundation (Weeks 1-4)", styles["h2"]))
data_table([
    ["Wk", "Goal", "Concrete actions"],
    ["1", "Soft launch + first 10 stores",
     "Deploy to Vercel; pick 10 friends with businesses; build their stores in person; record each in 15s."],
    ["2", "Content engine live",
     "Post 5 Reels (one per store). Set up Instagram + TikTok handles. Write the &ldquo;how I built ohp&rdquo; thread."],
    ["3", "First press &amp; partnerships",
     "DM 20 LB business pages (@lebanonbites, @beirutsouks, @829.beirut). Pitch 3 outlets (L'Orient, Mega, Annahar)."],
    ["4", "Seller community kicks off",
     "Create &ldquo;ohp founders&rdquo; WhatsApp group with the first 30 sellers. Host first product feedback call (Zoom)."],
], col_widths=[10*mm, 50*mm, 110*mm])

story.append(Paragraph("Phase 2 &mdash; Distribution (Weeks 5-8)", styles["h2"]))
data_table([
    ["Wk", "Goal", "Concrete actions"],
    ["5", "Activate referral loop",
     "Launch &ldquo;Refer a seller&rdquo;: both get Studio free for 30 days. Email + WhatsApp the first 50 sellers."],
    ["6", "First paid ads + influencer test",
     "Boost 3 best Reels. Pay 2 micro-creators (10-50k LB followers) $50 each for an authentic reel."],
    ["7", "Vertical case study",
     "Pick one vertical (e.g. home bakers). Build 10 stores in that niche. Publish &ldquo;Lebanese home bakery directory powered by ohp.&rdquo;"],
    ["8", "First Pro upsell push",
     "Email every active seller: &ldquo;Try Studio free for 14 days &mdash; custom domain + advanced analytics.&rdquo;"],
], col_widths=[10*mm, 50*mm, 110*mm])

story.append(Paragraph("Phase 3 &mdash; Compound (Weeks 9-13)", styles["h2"]))
data_table([
    ["Wk", "Goal", "Concrete actions"],
    ["9", "Big public moment",
     "Product Hunt launch. Stack day-of: 30 sellers ready to upvote + comment with their stories."],
    ["10", "Influencer wave",
     "5 paid macro-creators (LB / MENA, 100k+). Each builds their own ohp store live on IG/TikTok."],
    ["11", "Whish co-marketing",
     "Approach Whish for a joint &ldquo;Get paid through ohp + Whish&rdquo; campaign. They get sellers, you get reach."],
    ["12", "Localize for Saudi/UAE",
     "Add SAR/AED currency + Arabic dialect copy. Pitch to one Khaleeji creator with 100k+ followers."],
    ["13", "Press push + retention sprint",
     "Pitch Wamda, Forbes Middle East, MIT Tech Review Arab. Internal: fix the top 3 churn reasons surfaced in week 12 calls."],
], col_widths=[10*mm, 50*mm, 110*mm])
story.append(PageBreak())

# CONTENT CALENDAR -------------------------------------------------------
story += section_header(6, "Content calendar &mdash; first month")
story.append(Paragraph(
    "Five posts per week, alternating IG Reel + TikTok + carousel. Founder voice. Real sellers. Real numbers.",
    styles["body"]))
data_table([
    ["Day", "Format", "Hook", "CTA"],
    ["Mon", "IG Reel", "&ldquo;She used to take orders on paper. Now she sells on a link.&rdquo;",
     "Build yours free at ohp.app"],
    ["Tue", "Carousel", "&ldquo;5 mistakes Lebanese small businesses make on Instagram (and how a link fixes it).&rdquo;",
     "Read full thread / Try ohp"],
    ["Wed", "TikTok", "Founder POV: &ldquo;Building a store for a Tripoli juice shop in 3 minutes.&rdquo;",
     "Comment 'link' for the demo"],
    ["Thu", "IG Reel", "Customer testimonial: &ldquo;I sold 28 cookies last weekend through my ohp link.&rdquo;",
     "Steal her setup"],
    ["Fri", "Story / Live", "Build-in-public: weekly numbers, what we shipped, what we broke.",
     "DM us for early access"],
    ["Sat", "Reel", "Before / after: chaotic IG bio &rarr; clean ohp link with menu.",
     "Same upgrade in 60 seconds"],
    ["Sun", "Rest / repost", "Repost a seller's reel that featured their ohp store.",
     "Tag us to be featured"],
], col_widths=[14*mm, 22*mm, 90*mm, 44*mm])
story.append(Spacer(1, 10))
story.append(Paragraph("Five evergreen Reel hooks", styles["h2"]))
story += bullets([
    "&ldquo;What &lsquo;link in bio&rsquo; should actually look like in 2026.&rdquo;",
    "&ldquo;Stop typing prices into DMs. Do this instead.&rdquo;",
    "&ldquo;Watch a Hamra salon book 12 appointments in 24 hours.&rdquo;",
    "&ldquo;The Whish trick most Lebanese sellers don't know.&rdquo;",
    "&ldquo;Day in the life of a one-person bakery (with a real store).&rdquo;",
])
story.append(PageBreak())

# PARTNERSHIPS -----------------------------------------------------------
story += section_header(7, "Partnerships &mdash; concrete targets")
story.append(Paragraph("Tier 1 &mdash; talk to these first (high leverage, warm intros possible)", styles["h2"]))
data_table([
    ["Partner", "What they get", "What we get"],
    ["Whish Money", "&ldquo;Powered by Whish&rdquo; on 1,000+ checkout screens.",
     "Co-marketing, fee discount, joint launch post."],
    ["Berytech", "Tools for their incubated startups.",
     "Logo on landing page, founder talk slot."],
    ["AUB / LAU entrepreneurship clubs", "Free Studio for student businesses.",
     "200+ student sellers, brand ambassadors."],
    ["OMT / Wakilni (delivery)", "Built-in delivery option at checkout.",
     "Sellers say yes faster when delivery is solved."],
    ["@lebanonbites &amp; @beirutpages (IG)", "Free Studio + co-branded directory.",
     "Reach 200k+ followers, monthly featured stores."],
], col_widths=[55*mm, 60*mm, 55*mm])
story.append(Paragraph("Tier 2 &mdash; reach by month 2", styles["h2"]))
story += bullets([
    "<b>Beirut Digital District &mdash;</b> sponsor a small &ldquo;ohp meets BDD&rdquo; demo night.",
    "<b>Souk el Tayeb &mdash;</b> every vendor at the farmer's market gets a free store on the spot.",
    "<b>Lebanese Center for Entrepreneurship &mdash;</b> include ohp in their starter toolkit.",
    "<b>Local accelerators (Speed, Flat6Labs MENA) &mdash;</b> mention ohp as the default storefront for portfolio companies.",
])
story.append(Paragraph("Tier 3 &mdash; once we have proof", styles["h2"]))
story += bullets([
    "<b>Wamda</b> &mdash; pitch a feature once we hit 500 stores.",
    "<b>Forbes Middle East / Arabian Business</b> &mdash; profile the founder, regional angle.",
    "<b>Khaleeji creators (KSA / UAE)</b> &mdash; one large paid post to validate MENA expansion.",
])
story.append(PageBreak())

# GROWTH LOOPS -----------------------------------------------------------
story += section_header(8, "Growth loops &mdash; built into the product")
story.append(Paragraph(
    "Marketing spend is finite. Loops compound. Every loop below is wired or wire-able with what we already built.",
    styles["body"]))

loops = [
    ("Loop 1 &mdash; the &ldquo;Made with ohp&rdquo; footer",
     "Every storefront on the free plan shows a small &ldquo;Made with ohp&rdquo; link in the footer. "
     "Each storefront is shared an average of <b>~8 times</b> in its first month (bio, stories, posts). "
     "If 0.5&#37; of those clicks become a sign-up: 500 stores &rarr; 4,000 shares &rarr; 20 new stores/month free."),
    ("Loop 2 &mdash; checkout hand-off as marketing",
     "When a buyer checks out via WhatsApp, the message includes &ldquo;Order via ohp.app/&lt;store&gt;&rdquo;. "
     "The seller's WhatsApp contacts (other sellers, friends) see it. Quiet, constant proof."),
    ("Loop 3 &mdash; seller referrals",
     "&ldquo;Invite a seller, both get Studio free for 30 days.&rdquo; Tracked via a unique code in each seller's dashboard."),
    ("Loop 4 &mdash; the public directory",
     "Free auto-generated city directory: <b>ohp.app/beirut</b>, <b>/tripoli</b>, <b>/jounieh</b> &mdash; lists every "
     "published store. Sellers get SEO they couldn't get alone. Buyers discover stores. Loop closes."),
    ("Loop 5 &mdash; the founder's build-in-public thread",
     "Weekly numbers on X/Threads &mdash; total stores, MRR, biggest win/biggest fail. "
     "Each post seeds curiosity and credibility &mdash; especially powerful in MENA tech-twitter."),
]
for title, body in loops:
    story.append(Paragraph(title, styles["h3"]))
    story.append(Paragraph(body, styles["body"]))
story.append(PageBreak())

# KPIs -------------------------------------------------------------------
story += section_header(9, "KPIs &amp; targets")
story.append(Paragraph("North-star &amp; lead indicators", styles["h2"]))
data_table([
    ["Metric", "Why it matters", "Target by day 90"],
    ["Weekly Active Sellers (WAS)", "Best leading indicator of revenue.", "150"],
    ["Total live stores", "Vanity but useful for partnerships &amp; press.", "500"],
    ["Paying subscribers", "Cashflow.", "30"],
    ["MRR", "Real revenue.", "$1,200"],
    ["Stores per acquisition source", "Tells you what to double down on.", "Tracked weekly."],
    ["Activation rate (signup &rarr; first order)", "Onboarding quality.", ">= 40&#37;"],
    ["Time-to-first-order", "Product friction.", "< 48 hours"],
    ["Referral coefficient (k-factor)", "Are loops compounding?", ">= 0.3"],
], col_widths=[60*mm, 80*mm, 30*mm])

story.append(Paragraph("Headline targets at a glance", styles["h2"]))
row = Table([[
    kpi_card("500", "Live stores"),
    kpi_card("150", "Weekly active"),
    kpi_card("30", "Paying"),
    kpi_card("$1.2k", "MRR"),
]], colWidths=[42*mm]*4, hAlign="CENTER")
row.setStyle(TableStyle([
    ("VALIGN", (0,0), (-1,-1), "MIDDLE"),
    ("LEFTPADDING", (0,0), (-1,-1), 3),
    ("RIGHTPADDING", (0,0), (-1,-1), 3),
]))
story.append(row)
story.append(Spacer(1, 14))

story.append(Paragraph("Reporting cadence", styles["h2"]))
story += bullets([
    "<b>Daily</b> &mdash; signups + stores live (one Slack/Whish ping).",
    "<b>Weekly</b> &mdash; the 8 metrics above, posted publicly on X/Threads.",
    "<b>Monthly</b> &mdash; cohort analysis: how many of last month's signups are still active?",
])
story.append(PageBreak())

# CLOSING ----------------------------------------------------------------
story += section_header(10, "The mindset")
story.append(highlight_box(
    "<b>Do things that don't scale.</b> Walk into 50 shops yourself. Build 50 stores by hand. "
    "Reply to every DM personally. Lebanon is small enough that one founder can hand-pick the first "
    "200 customers &mdash; and those 200 become a movement."))
story.append(Spacer(1, 14))
story.append(Paragraph("If only three things get done", styles["h2"]))
story += bullets([
    "<b>1. Ship 5 Reels per week, every week.</b> Real sellers, real screens. Volume beats perfection.",
    "<b>2. Walk into 5 small businesses per week.</b> Build their store for free. Their gratitude becomes your content.",
    "<b>3. Make the &ldquo;Made with ohp&rdquo; footer impossible to remove on the free plan.</b> Every store sells you for free.",
])
story.append(Spacer(1, 14))
story.append(Paragraph(
    "&ldquo;In MENA, distribution is not a department &mdash; it's the founder's calendar.&rdquo;",
    styles["quote"]))
story.append(Spacer(1, 30))
story.append(HRFlowable(width="100%", thickness=0.5, color=INK_200))
story.append(Spacer(1, 6))
story.append(Paragraph("ohp / 2026 &middot; Sell anything, from one link.", styles["footer"]))

# -------- build --------
doc = SimpleDocTemplate(
    "ohp-marketing-strategy.pdf",
    pagesize=A4,
    leftMargin=20*mm, rightMargin=20*mm,
    topMargin=26*mm, bottomMargin=22*mm,
    title="ohp / Marketing strategy",
    author="ohp",
)
doc.build(story, onFirstPage=page_decorations, onLaterPages=page_decorations)
print("OK")
