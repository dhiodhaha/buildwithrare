// Additive "glow" wordmark: three stacked, blurred copies of the text that add light to the aura
// (body, luminosity "silver", plus-lighter edge), plus one soft light that sweeps across the hero.
// Sizes are in cqw of the hero <section>, which is the size container. Values and keyframes live in index.css.
export function RareGlowWordmark({ text }: { text: string }) {
  const word = text.trim() || 'rare';
  return (
    <>
      <span aria-hidden="true" className="rare-light" />
      <div aria-hidden="true" className="rare-wordmark">
        <p className="rare-wordmark-body">{word}</p>
        <p className="rare-wordmark-silver">{word}</p>
        <p className="rare-wordmark-edge">{word}</p>
      </div>
      <div aria-hidden="true" className="rare-edge-fade" />
    </>
  );
}
