/** Wpisy pogrupowane po roku: rok raz, po lewej, a obok wszystkie wpisy z tego roku. Stałe ekspozycje mają rok „od …”. */
export default function YearList({ items }: { items: { year: number; title: string; place?: string; text?: string; ongoing?: boolean }[] }) {
  const label = (e: { year: number; ongoing?: boolean }) => (e.ongoing ? `od ${e.year}` : String(e.year));
  const groups = [...new Set(items.map(label))];
  return (
    <ol className="years">
      {groups.map((g) => (
        <li key={g}>
          <span className="year">{g}</span>
          <ul>
            {items.filter((e) => label(e) === g).map((e, i) => (
              <li key={i}>
                {e.title}
                {e.place && <span className="place">{e.place}</span>}
                {e.text && <span className="year-text">{e.text}</span>}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
