import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { doctors, getDoctorById } from '../data/doctors.js';
import { specializations } from '../data/specializations.js';
import DoctorAvatar from './DoctorAvatar.jsx';

export default function DoctorSearch({ placeholder = 'Search doctors, specialties...', autoFocus = false }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { doctors: [], specializations: [] };

    const matchedDoctors = doctors
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialization.toLowerCase().includes(q) ||
          d.hospital.toLowerCase().includes(q),
      )
      .slice(0, 6);

    const matchedSpecs = specializations
      .filter((s) => s.name.toLowerCase().includes(q) || s.keywords.some((k) => k.includes(q)))
      .slice(0, 3);

    return { doctors: matchedDoctors, specializations: matchedSpecs };
  }, [query]);

  const items = useMemo(() => {
    const list = [];
    results.specializations.forEach((s) => list.push({ type: 'spec', ...s }));
    results.doctors.forEach((d) => list.push({ type: 'doctor', ...d }));
    return list;
  }, [results]);

  useEffect(() => {
    setHighlight(0);
  }, [query]);

  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlight((h) => Math.min(h + 1, items.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlight((h) => Math.max(h - 1, 0));
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, items.length]);

  const goTo = (item) => {
    setOpen(false);
    setQuery('');
    if (item.type === 'doctor') {
      navigate(`/doctors/${item.id}`);
    } else {
      navigate(`/doctors?specialization=${encodeURIComponent(item.name)}`);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) {
      navigate(`/doctors?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
      return;
    }
    const target = items[Math.min(highlight, items.length - 1)];
    goTo(target);
  };

  return (
    <div className="search-box">
      <Search className="sb-icon" aria-hidden="true" />
      <form onSubmit={onSubmit} role="search">
        <label className="sr-only" htmlFor="global-doctor-search">
          Search doctors and specialties
        </label>
        <input
          id="global-doctor-search"
          ref={inputRef}
          type="search"
          placeholder={placeholder}
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 160)}
          autoComplete="off"
        />
      </form>

      {open && query.trim() && (
        <div className="search-results" role="listbox" aria-label="Search results">
          {items.length === 0 ? (
            <div className="search-empty">
              No matches for &ldquo;{query}&rdquo;. Try a doctor name or specialty.
            </div>
          ) : (
            items.map((item, i) => (
              <button
                key={`${item.type}-${item.id}`}
                type="button"
                role="option"
                aria-selected={i === highlight}
                className={`search-result-item ${i === highlight ? 'highlighted' : ''}`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  goTo(item);
                }}
                onMouseEnter={() => setHighlight(i)}
              >
                {item.type === 'doctor' ? (
                  <>
                    <DoctorAvatar name={item.name} size={44} />
                    <span>
                      <strong>{item.name}</strong>
                      <span>{item.specialization}</span>
                    </span>
                  </>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: 'var(--accent-soft)',
                        color: 'var(--accent-strong)',
                        display: 'grid',
                        placeItems: 'center',
                        fontWeight: 700,
                        fontSize: 15,
                      }}
                    >
                      {item.name[0]}
                    </span>
                    <span>
                      <strong>{item.name}</strong>
                      <span>Specialization</span>
                    </span>
                  </span>
                )}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
