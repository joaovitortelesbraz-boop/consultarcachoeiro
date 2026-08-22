import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { doctors, exams, specialties, specialtySearchHints } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';

type Result =
  | { type: 'specialty'; id: string; title: string; subtitle: string }
  | { type: 'doctor'; id: string; title: string; subtitle: string }
  | { type: 'exam'; id: string; title: string; subtitle: string };

export function SearchBar() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [] as Result[];

    const specialtyHits: Result[] = specialties
      .filter((s) => s.name.toLowerCase().includes(q) || s.shortDescription.toLowerCase().includes(q))
      .map((s) => ({
        type: 'specialty',
        id: s.id,
        title: s.name,
        subtitle: 'Especialidade',
      }));

    const doctorHits: Result[] = doctors
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q),
      )
      .map((d) => ({
        type: 'doctor',
        id: d.id,
        title: d.name,
        subtitle: d.specialty,
      }));

    const examHits: Result[] = exams
      .filter((e) => e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q))
      .map((e) => ({
        type: 'exam',
        id: e.id,
        title: e.name,
        subtitle: 'Exame / serviço',
      }));

    return [...specialtyHits, ...doctorHits, ...examHits].slice(0, 8);
  }, [query]);

  const openResult = (item: Result) => {
    const url =
      item.type === 'specialty'
        ? getWhatsAppUrl({ type: 'specialty', name: item.title })
        : item.type === 'doctor'
          ? getWhatsAppUrl({ type: 'doctor', name: item.title })
          : getWhatsAppUrl({ type: 'exam', name: item.title });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="search-bar" aria-label="Busca">
      <div className="container">
        <div className="search-bar__card">
          <div className="search-bar__copy">
            <h2>O que você está procurando?</h2>
            <p>Busque uma especialidade, profissional ou exame.</p>
          </div>

          <div className="search-bar__field">
            <Search size={18} aria-hidden="true" />
            <label className="sr-only" htmlFor="site-search">
              Buscar especialidade, profissional ou exame
            </label>
            <input
              id="site-search"
              type="search"
              placeholder="Busque uma especialidade, profissional ou exame..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </div>

          {results.length > 0 && (
            <ul className="search-bar__results" role="listbox">
              {results.map((item) => (
                <li key={`${item.type}-${item.id}`}>
                  <button type="button" onClick={() => openResult(item)}>
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="search-bar__hints">
            {specialtySearchHints.map((hint) => (
              <button key={hint} type="button" onClick={() => setQuery(hint)}>
                {hint}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
