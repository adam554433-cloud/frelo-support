export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
};

export type Category = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  articles: Article[];
};

export const categories: Category[] = [
  {
    slug: "orders-shipping",
    title: "Orders & Shipping",
    description: "Track your order, delivery times, and shipping info.",
    icon: "📦",
    articles: [
      {
        slug: "where-is-my-order",
        title: "Where is my order?",
        excerpt: "How to track your Frelo order after it ships.",
        content: `Once your order ships, you'll receive a confirmation email with a tracking link. Shipping typically takes 3–7 business days within the US.

If you haven't received a tracking email within 2 business days of placing your order, check your spam folder first. If it's not there, reach out to us at support@tryfrelo.com and we'll look into it right away.

**Order Processing Time**
Orders are processed within 1–2 business days (Monday–Friday, excluding holidays). Orders placed on weekends are processed the following Monday.

**Track Your Order**
Click the tracking link in your shipping confirmation email to see real-time updates from the carrier.`,
      },
      {
        slug: "how-long-does-shipping-take",
        title: "How long does shipping take?",
        excerpt: "Estimated delivery times for US and international orders.",
        content: `**United States**
Standard shipping: 3–7 business days after your order is processed.

**International**
We currently ship to select international destinations. Delivery times vary by country — typically 7–14 business days. International customers may be responsible for any local customs duties or import fees.

**Processing Time**
All orders are processed within 1–2 business days. You'll get a shipping confirmation email with tracking as soon as your order leaves our warehouse.

If your order hasn't arrived within the estimated timeframe, contact us at support@tryfrelo.com.`,
      },
      {
        slug: "can-i-change-or-cancel-my-order",
        title: "Can I change or cancel my order?",
        excerpt: "How to modify or cancel an order before it ships.",
        content: `We process orders quickly, but if you need to make a change, contact us at support@tryfrelo.com as soon as possible.

**Before shipping:** If your order hasn't shipped yet, we'll do our best to make the change or cancel it for you.

**After shipping:** Once an order has shipped, we're unable to modify or cancel it. You're welcome to return it under our 30-day money-back guarantee once it arrives.

**Subscription orders:** You can pause, skip, or cancel your subscription at any time from your account page — changes made at least 24 hours before your next billing date will apply to that cycle.`,
      },
      {
        slug: "do-you-ship-internationally",
        title: "Do you ship internationally?",
        excerpt: "Countries we currently ship to and what to expect.",
        content: `Yes — we ship to select international destinations including Canada, the UK, Australia, and several EU countries.

**What to expect:**
- Delivery: 7–14 business days
- Shipping costs are calculated at checkout based on your location
- You may be responsible for local customs duties or import taxes — these are set by your country and are not in our control

If your country isn't available at checkout, email us at support@tryfrelo.com and we'll let you know if we can accommodate your order.`,
      },
    ],
  },
  {
    slug: "subscription",
    title: "Subscription",
    description: "Manage your subscription, billing, and delivery schedule.",
    icon: "🔄",
    articles: [
      {
        slug: "how-does-the-subscription-work",
        title: "How does the subscription work?",
        excerpt: "Everything about Frelo's subscribe & save program.",
        content: `Frelo's subscription lets you get your favourite creatine chocolate delivered automatically on your schedule — and save money every order.

**How it works:**
1. Choose your product and select "Subscribe & Save" at checkout
2. Pick your delivery frequency (every 30, 45, or 60 days)
3. You'll be billed automatically on each renewal date
4. Your order ships within 1–2 business days of billing

**Benefits:**
- Save on every order vs. one-time purchase price
- Free shipping on all subscription orders
- Skip, pause, or cancel anytime — no fees, no hassle

You can manage everything from your account page at tryfrelo.com.`,
      },
      {
        slug: "how-do-i-pause-or-cancel",
        title: "How do I pause or cancel my subscription?",
        excerpt: "Step-by-step guide to pausing or cancelling.",
        content: `You're always in control. Here's how to manage your subscription:

**To pause:**
1. Log in to your account at tryfrelo.com
2. Go to "Subscriptions"
3. Select the subscription you want to pause
4. Choose a resume date

**To cancel:**
1. Log in to your account at tryfrelo.com
2. Go to "Subscriptions"
3. Select "Cancel Subscription"
4. Confirm the cancellation

Changes take effect immediately. If your next billing date is within 24 hours, the change will apply to the following cycle.

Need help? Email us at support@tryfrelo.com — we're happy to assist.`,
      },
      {
        slug: "can-i-change-my-delivery-frequency",
        title: "Can I change my delivery frequency?",
        excerpt: "How to update how often your subscription ships.",
        content: `Yes — you can change your delivery frequency anytime from your account page.

**Steps:**
1. Log in at tryfrelo.com
2. Go to "Subscriptions"
3. Select "Edit" on your subscription
4. Choose a new frequency: every 30, 45, or 60 days
5. Save changes

The new frequency takes effect on your next billing cycle. If you'd like to skip an upcoming order instead of changing frequency permanently, you can use the "Skip Next Order" option.`,
      },
      {
        slug: "when-will-i-be-billed",
        title: "When will I be billed?",
        excerpt: "Understanding your subscription billing dates.",
        content: `You're billed on the same date each cycle, based on when you first subscribed.

For example: if you subscribed on May 1st with a 30-day frequency, your next billing date is May 31st.

**To view your next billing date:**
1. Log in at tryfrelo.com
2. Go to "Subscriptions"
3. Your next billing date is listed under each active subscription

**Failed payments:** If a payment fails, we'll retry automatically. You'll also receive an email prompting you to update your payment method. Your subscription is paused until the payment is resolved.`,
      },
    ],
  },
  {
    slug: "product-ingredients",
    title: "Product & Ingredients",
    description: "What's inside Frelo, how it works, and how to use it.",
    icon: "🍫",
    articles: [
      {
        slug: "what-is-frelo",
        title: "What is Frelo?",
        excerpt: "The world's first creatine in chocolate ball form.",
        content: `Frelo is creatine monohydrate — the most researched performance supplement in the world — reimagined as a premium dark chocolate ball.

Instead of chalky powder that never mixes right, Frelo gives you your daily creatine in a form that's actually enjoyable: a rich, zero-sugar dark chocolate ball you just eat.

**Why creatine?**
Creatine is one of the most studied supplements ever. Research consistently shows it supports:
- Increased strength and power output
- Faster muscle recovery
- Improved cognitive function and mental energy
- Better endurance during high-intensity exercise

**Why chocolate?**
Because you'll actually take it every day. Consistency is everything with creatine — and it's a lot easier to be consistent with something that tastes like a treat.`,
      },
      {
        slug: "how-much-creatine-per-ball",
        title: "How much creatine is in each ball?",
        excerpt: "Dosage, serving size, and daily recommendation.",
        content: `Each Frelo ball contains **1g of pure creatine monohydrate**.

**Daily Serving:** 5 balls = 5g creatine — the clinically studied daily dose for most adults.

You can eat your 5 balls all at once or spread them throughout the day — both approaches are equally effective. Creatine works through accumulation in your muscles over time, so consistency matters more than timing.

**Loading phase:** Not required. You can start with 5 balls/day and see results within 2–4 weeks. Some people choose to "load" with a higher dose (20g/day) for the first 5–7 days to saturate muscles faster, but this is optional.`,
      },
      {
        slug: "what-are-the-ingredients",
        title: "What are the ingredients?",
        excerpt: "Full ingredient list and what each one does.",
        content: `Frelo is made with a short, clean list of ingredients:

- **Creatine Monohydrate** — 1g per ball, pharmaceutical grade
- **Dark Chocolate** (cocoa mass, cocoa butter) — premium quality, no fillers
- **Sweetener** (erythritol, stevia) — zero sugar, zero glycemic impact
- **Sunflower Lecithin** — emulsifier for smooth texture
- **Natural Flavours** — nothing artificial

**What's NOT in Frelo:**
- No sugar
- No dairy
- No gluten
- No artificial colours or preservatives
- No fillers or proprietary blends

Frelo is fully **vegan, gluten-free, and non-GMO**.`,
      },
      {
        slug: "is-it-safe-to-take-daily",
        title: "Is it safe to take daily?",
        excerpt: "Safety, research, and who should consult a doctor.",
        content: `Yes. Creatine monohydrate is one of the most extensively researched supplements in existence, with decades of studies confirming its safety for long-term daily use in healthy adults.

**Key facts:**
- Safe for continuous daily use — no need to cycle on and off
- No evidence of kidney or liver harm in healthy individuals
- Well-tolerated with minimal side effects at the recommended 5g/day dose

**Who should consult a doctor first:**
- People with pre-existing kidney conditions
- Those taking prescription medications
- Pregnant or breastfeeding individuals

If you have any health concerns, always check with your healthcare provider before starting any new supplement.`,
      },
      {
        slug: "is-frelo-vegan",
        title: "Is Frelo vegan and allergen-free?",
        excerpt: "Dietary certifications and allergen information.",
        content: `**Yes — Frelo is 100% vegan.**

No animal products, no dairy, no gelatin, no beeswax — nothing derived from animals.

**Allergen info:**
- Gluten-free ✓
- Dairy-free ✓
- Soy-free ✓
- Nut-free ✓ (produced in a facility that does not handle tree nuts or peanuts)
- Non-GMO ✓

**Certifications:** Frelo is manufactured in a GMP-certified facility with regular third-party testing for purity and potency.

If you have a specific allergy concern not listed here, email us at support@tryfrelo.com before purchasing.`,
      },
    ],
  },
  {
    slug: "returns-refunds",
    title: "Returns & Refunds",
    description: "Our money-back guarantee, return policy, and how to request a refund.",
    icon: "↩️",
    articles: [
      {
        slug: "what-is-your-return-policy",
        title: "What is your return policy?",
        excerpt: "Frelo's 30-day money-back guarantee explained.",
        content: `We stand behind Frelo 100%. If you're not satisfied for any reason, we offer a **30-day money-back guarantee** from the date of delivery.

**How it works:**
- Try Frelo for up to 30 days
- If you're not happy, contact us at support@tryfrelo.com
- We'll process a full refund — no need to return the product

**Fine print:**
- One refund per customer
- Applies to your first order only (subsequent orders are not covered under the guarantee)
- Refunds are processed to the original payment method within 5–7 business days

We don't make returns difficult. If Frelo didn't work for you, just let us know.`,
      },
      {
        slug: "how-do-i-request-a-refund",
        title: "How do I request a refund?",
        excerpt: "Step-by-step process for getting your money back.",
        content: `Requesting a refund is simple:

1. Email us at **support@tryfrelo.com** with the subject line "Refund Request"
2. Include your order number (found in your confirmation email)
3. Briefly tell us why you'd like a refund — we read every message and use feedback to improve

That's it. No complicated forms, no returns label, no shipping the product back.

**Timeline:** Once we receive your request, we'll confirm by email within 1 business day. Refunds are processed to your original payment method within 5–7 business days.`,
      },
      {
        slug: "my-order-arrived-damaged",
        title: "My order arrived damaged or incorrect.",
        excerpt: "What to do if something went wrong with your delivery.",
        content: `We're sorry to hear that — this shouldn't happen, and we'll make it right immediately.

**What to do:**
1. Take a photo of the damaged or incorrect item
2. Email us at **support@tryfrelo.com** with your order number and the photo
3. We'll send a replacement or issue a full refund — your choice

You don't need to return the damaged product.

**Response time:** We respond to all damage/incorrect order reports within 1 business day.`,
      },
    ],
  },
  {
    slug: "general-faq",
    title: "General FAQ",
    description: "Common questions about Frelo, our guarantee, and getting in touch.",
    icon: "💬",
    articles: [
      {
        slug: "where-can-i-buy-frelo",
        title: "Where can I buy Frelo?",
        excerpt: "Frelo is available exclusively on tryfrelo.com.",
        content: `Frelo is available exclusively at **tryfrelo.com**.

We sell direct-to-consumer only — you won't find us on Amazon, Walmart, or in retail stores. This lets us keep our quality standards high, offer better prices, and make sure you always get a fresh product.

**Why direct only?**
When you buy from a third-party retailer, there's no way for us to guarantee freshness, proper storage, or that you're getting an authentic product. Buying from tryfrelo.com means you get it straight from us.`,
      },
      {
        slug: "do-you-have-a-money-back-guarantee",
        title: "Do you have a money-back guarantee?",
        excerpt: "Yes — 30 days, no questions asked.",
        content: `Yes. We offer a **30-day money-back guarantee** on your first order.

If Frelo doesn't deliver the results you expected, email us at support@tryfrelo.com within 30 days of delivery and we'll give you a full refund — no questions asked, no need to return the product.

We're confident you'll love Frelo. But if you don't, we don't want your money.`,
      },
      {
        slug: "how-do-i-contact-support",
        title: "How do I contact support?",
        excerpt: "Ways to reach the Frelo team.",
        content: `The best way to reach us is by email:

📧 **support@tryfrelo.com**

We respond to all emails within **1 business day** (Monday–Friday).

**What to include in your email:**
- Your order number (if you have one)
- A brief description of your question or issue

We're a small, passionate team and we read every message. We're here to help — don't hesitate to reach out.`,
      },
      {
        slug: "how-long-until-i-see-results",
        title: "How long until I see results?",
        excerpt: "What to expect in your first weeks taking Frelo.",
        content: `Creatine is not an instant supplement — it works by gradually saturating your muscles over time.

**What to expect:**
- **Week 1–2:** Muscle creatine stores begin to increase. Some people notice slightly better endurance or reduced fatigue.
- **Week 3–4:** Most people notice meaningful improvements in strength, power output, and recovery.
- **Week 6+:** Full saturation. You're working with optimal creatine levels — the research-backed benefits are fully in play.

**The key is consistency.** Taking 5 balls every day — even on rest days — is what drives results. Creatine doesn't "turn off" on non-training days; it's maintaining your muscle stores constantly.

Results vary by individual, training intensity, and diet. Creatine works best alongside regular exercise and adequate protein intake.`,
      },
    ],
  },
];

export function getAllArticles() {
  return categories.flatMap((cat) =>
    cat.articles.map((article) => ({ ...article, category: cat }))
  );
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug) ?? null;
}

export function getArticleBySlug(categorySlug: string, articleSlug: string) {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return null;
  const article = category.articles.find((a) => a.slug === articleSlug) ?? null;
  return article ? { article, category } : null;
}
