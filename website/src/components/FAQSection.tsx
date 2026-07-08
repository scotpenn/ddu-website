type FAQ = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  items: FAQ[];
};

export function FAQSection({ eyebrow = "FAQ", title, description, items }: FAQSectionProps) {
  return (
    <section className="section faq-section">
      <div className="container">
        <div className="section-heading">
          <span>{eyebrow}</span>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        <div className="faq-list">
          {items.map((item) => (
            <article className="faq-item" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
