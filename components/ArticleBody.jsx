export default function ArticleBody({ body }) {
  return (
    <div className="prose-article">
      {body.map((block, i) => {
        if (block.type === "h2") {
          return (
            <h2 key={i} className="font-display text-2xl font-bold text-cream mt-10 mb-3">
              {block.text}
            </h2>
          );
        }
        if (block.type === "p") {
          return (
            <p key={i} className="text-[17px] leading-[1.75] text-cream/90 mb-5">
              {block.text}
            </p>
          );
        }
        if (block.type === "formula") {
          return (
            <code
              key={i}
              className="block font-mono text-sm text-cream/70 bg-surface rounded-lg px-4 py-3 border border-gold/30 mb-5"
            >
              {block.text}
            </code>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={i} className="list-disc pl-5 space-y-2 mb-5 text-[17px] leading-[1.7] text-cream/90">
              {block.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          );
        }
        return null;
      })}
    </div>
  );
}
