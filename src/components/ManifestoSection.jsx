import useReveal from '../hooks/useReveal';

const stats = [
  { number: '+200', label: 'قطعة فنية فريدة' },
  { number: '∞',    label: 'لا حدود للإلهام' },
  { number: '١',    label: 'وجهة في بنغازي' },
];

export default function ManifestoSection() {
  const labelRef  = useReveal();
  const lineRef   = useReveal();
  const textRef   = useReveal();
  const quoteRef  = useReveal();
  const statsRef  = useReveal();
  const s1Ref     = useReveal();
  const s2Ref     = useReveal();
  const s3Ref     = useReveal();

  return (
    <section
      className="manifesto-section"
      id="about"
      aria-label="About Infinity Company"
    >
      <span ref={labelRef} className="manifesto-label rv">من نحن</span>

      <div ref={lineRef} className="manifesto-line rv" />

      <p ref={textRef} className="manifesto-text rv">
        في انفينيتي، نؤمن أن كل مساحة تستحق{' '}
        <strong>روحاً</strong>{' '}
        وكل زاوية تستحق{' '}
        <strong>قصة.</strong>
      </p>

      <div ref={quoteRef} className="manifesto-quote-block rv">
        <div className="manifesto-quote-mark" aria-hidden="true">"</div>
        <p className="manifesto-quote-text">
          نقدّم مجموعة مختارة بعناية — من التماثيل إلى المنحوتات — لتحوّل أي مساحة إلى تحفة فنية.
        </p>
      </div>

      <div ref={statsRef} className="stats-grid rv">
        {[s1Ref, s2Ref, s3Ref].map((r, i) => (
          <div key={stats[i].number} ref={r} className="stat-item rv rv-delay-1">
            <span className="stat-number">{stats[i].number}</span>
            <span className="stat-label-ar">{stats[i].label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
