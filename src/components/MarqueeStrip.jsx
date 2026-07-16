const items = [
  'شركة انفينيتي',
  'بنغازي — ليبيا',
  'معرض الديكور الراقي',
  'مصمَّم ليُلهم',
  'فن ومنحوتات',
  'مجموعة فاخرة',
  'التماثيل والمنحوتات',
  'ديكور المنزل',
  'التحف السيراميكية',
  'التصميم الداخلي',
];

const allItems = [...items, ...items];

export default function MarqueeStrip() {
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {allItems.map((item, i) => (
          <span key={i} className="marquee-item">
            <span className="marquee-dot" />
            <span className="marquee-item-ar">{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
