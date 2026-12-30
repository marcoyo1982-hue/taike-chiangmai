const BASE = "https://taike-chiangmai.com";

function parseFaq(body?: string): { question: string; answer: string }[] {
  if (!body) return [];
  const pairs: { question: string; answer: string }[] = [];
  const lines = body.split("\n");
  let q: string | null = null;
  let a: string[] = [];
  const flush = () => {
    if (q && a.join(" ").trim()) {
      pairs.push({ question: q, answer: a.join(" ").replace(/\s+/g, " ").trim() });
    }
    q = null;
    a = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    const qm = line.match(/^Q[:：]\s*(.+)$/);
    const am = line.match(/^A[:：]\s*(.+)$/);
    if (qm) {
      flush();
      q = qm[1].trim();
    } else if (am && q) {
      a.push(am[1].trim());
    } else if (q && a.length && line && !line.startsWith("#")) {
      a.push(line);
    }
  }
  flush();
  return pairs;
}

export default function ArticleJsonLd(props: {
  title: string;
  description: string;
  image: string;
  date?: string;
  url: string;
  body?: string;
  faqs?: { question: string; answer: string }[];
}) {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: props.title,
    description: props.description,
    image: [`${BASE}${props.image}`],
    ...(props.date
      ? { datePublished: props.date, dateModified: props.date }
      : {}),
    author: {
      "@type": "Person",
      name: "台客 Marco",
      url: `${BASE}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "台客在清邁",
      url: BASE,
    },
    mainEntityOfPage: `${BASE}${props.url}`,
    inLanguage: "zh-Hant",
  };

  const faqMap = new Map<string, { question: string; answer: string }>();
  for (const item of [...parseFaq(props.body), ...(props.faqs ?? [])]) {
    const key = item.question.replace(/[\s？?。．.、，,：:]/g, "");
    const existing = faqMap.get(key);
    if (!existing || item.answer.length > existing.answer.length) {
      faqMap.set(key, item);
    }
  }
  const faq = [...faqMap.values()];
  const faqPage =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />
      {faqPage && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
        />
      )}
    </>
  );
}

export function BrandJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "台客在清邁",
    url: BASE,
    description:
      "台客在清邁由 Marco 經營，在清邁生活 8 年的台灣房產顧問，曾受 TVBS《全球 Focus》與工商時報專訪，分享清邁房產、美食、旅遊與在地生活。LINE ID：angra308。",
    founder: {
      "@type": "Person",
      name: "台客 Marco",
      url: `${BASE}/about`,
    },
    sameAs: [
      "https://www.facebook.com/Taiwanesinchiangmai/",
      "https://www.instagram.com/taiwanese_in_chiangmai/",
      "https://www.threads.com/@taiwanese_in_chiangmai",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HomeJsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "台客在清邁",
    url: BASE,
    logo: `${BASE}/images/hero/hero-v1.jpg`,
    description:
      "台客在清邁由台客 Marco 經營，在清邁生活 8 年，分享清邁房產、美食、旅遊與在地生活，並提供清邁房產諮詢。LINE ID：angra308。",
    founder: {
      "@type": "Person",
      name: "台客 Marco",
      url: `${BASE}/about`,
      description: "在清邁生活 8 年的台灣房產顧問，曾受 TVBS《全球 Focus》與工商時報專訪。",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: "https://line.me/ti/p/~angra308",
    },
    sameAs: [
      "https://www.facebook.com/Taiwanesinchiangmai",
      "https://www.instagram.com/taiwanese_in_chiangmai/",
      "https://www.threads.com/@taiwanese_in_chiangmai",
    ],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "台客在清邁",
    url: BASE,
    inLanguage: "zh-Hant",
    publisher: { "@type": "Organization", name: "台客在清邁", url: BASE },
    author: { "@type": "Person", name: "台客 Marco", url: `${BASE}/about` },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
