type PageIntroProps = { eyebrow: string; title: string; summary: string; number?: string };

export function PageIntro({ eyebrow, title, summary, number }: PageIntroProps) {
  return (
    <section className="page-intro section-wrap">
      <div className="page-intro-meta"><span className="eyebrow">{eyebrow}</span>{number ? <span className="page-number">{number}</span> : null}</div>
      <h1>{title}</h1>
      <p className="page-intro-summary">{summary}</p>
    </section>
  );
}
