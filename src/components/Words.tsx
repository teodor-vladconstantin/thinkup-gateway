/** Headline whose words rise out of a mask, one after another. */
export default function Words({ text, delay = 0.5 }: { text: string; delay?: number }) {
  return (
    <span aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
          <span className="word-up inline-block" style={{ animationDelay: `${delay + i * 0.07}s` }}>
            {word}
            {"\u00A0"}
          </span>
        </span>
      ))}
    </span>
  );
}
