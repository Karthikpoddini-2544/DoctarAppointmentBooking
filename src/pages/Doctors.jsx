import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, Star, Briefcase } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import DoctorCard from '../components/DoctorCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { doctors } from '../data/doctors.js';
import { specializations } from '../data/specializations.js';

const EXPERIENCE_OPTIONS = [
  { value: 'any', label: 'Any Experience' },
  { value: '0-5', label: '0-5 Years' },
  { value: '5-10', label: '5-10 Years' },
  { value: '10+', label: '10+ Years' },
];

const AVAILABILITY_OPTIONS = [
  { value: 'any', label: 'Any Availability' },
  { value: 'today', label: 'Available Today' },
  { value: 'tomorrow', label: 'Available Tomorrow' },
];

const SORT_OPTIONS = [
  { value: 'rating-desc', label: 'Highest Rated' },
  { value: 'experience-desc', label: 'Most Experienced' },
  { value: 'fee-asc', label: 'Lowest Fee' },
  { value: 'name-asc', label: 'Name A-Z' },
];

export default function Doctors() {
  const [params, setParams] = useSearchParams();

  const [query, setQuery] = useState(params.get('q') || '');
  const [specialization, setSpecialization] = useState(params.get('specialization') || 'any');
  const [experience, setExperience] = useState('any');
  const [availability, setAvailability] = useState('any');
  const [sort, setSort] = useState('rating-desc');

  useEffect(() => {
    document.title = 'Find Doctors | Book a Doctor';
  }, []);

  useEffect(() => {
    const q = params.get('q');
    const spec = params.get('specialization');
    if (q) setQuery(q);
    if (spec) setSpecialization(spec);
  }, [params]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== 'any') next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    let list = [...doctors];
    const q = query.trim().toLowerCase();

    if (q) {
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialization.toLowerCase().includes(q) ||
          d.hospital.toLowerCase().includes(q) ||
          d.qualification.toLowerCase().includes(q),
      );
    }

    if (specialization !== 'any') {
      list = list.filter((d) => d.specialization === specialization);
    }

    if (experience === '0-5') list = list.filter((d) => d.experience <= 5);
    if (experience === '5-10') list = list.filter((d) => d.experience > 5 && d.experience <= 10);
    if (experience === '10+') list = list.filter((d) => d.experience > 10);

    if (availability === 'today') list = list.filter((d) => d.availableDays.includes('Sat'));
    if (availability === 'tomorrow') list = list.filter((d) => d.availableDays.includes('Mon'));

    switch (sort) {
      case 'experience-desc':
        list.sort((a, b) => b.experience - a.experience);
        break;
      case 'fee-asc':
        list.sort((a, b) => a.fee - b.fee);
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [query, specialization, experience, availability, sort]);

  const resetFilters = () => {
    setQuery('');
    setSpecialization('any');
    setExperience('any');
    setAvailability('any');
    setSort('rating-desc');
    setParams({}, { replace: true });
  };

  return (
    <>
      <PageHeader
        title="Find Your Doctor"
        subtitle="Search, filter and sort through verified doctors to find the perfect match for you."
        crumb="Doctors"
      />

      <div className="container" style={{ paddingBottom: 80 }}>
        {/* Search + filters */}
        <div className="filters-bar" role="search">
          <div className="filter-field" style={{ flex: 2, minWidth: 240 }}>
            <label htmlFor="doctor-search">Search Doctor</label>
            <div style={{ position: 'relative' }}>
              <Search
                size={17}
                style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', zIndex: 1 }}
                aria-hidden="true"
              />
              <input
                id="doctor-search"
                type="search"
                placeholder="Search by name, specialty or hospital..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  updateParam('q', e.target.value);
                }}
                style={{ paddingLeft: 40 }}
              />
            </div>
          </div>

          <div className="filter-field">
            <label htmlFor="spec-filter">Specialization</label>
            <div className="select-wrap">
              <select
                id="spec-filter"
                value={specialization}
                onChange={(e) => {
                  setSpecialization(e.target.value);
                  updateParam('specialization', e.target.value);
                }}
              >
                <option value="any">All Specializations</option>
                {specializations.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
              <SlidersHorizontal className="select-chevron" aria-hidden="true" />
            </div>
          </div>

          <div className="filter-field">
            <label htmlFor="exp-filter">Experience</label>
            <div className="select-wrap">
              <select id="exp-filter" value={experience} onChange={(e) => setExperience(e.target.value)}>
                {EXPERIENCE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <SlidersHorizontal className="select-chevron" aria-hidden="true" />
            </div>
          </div>

          <div className="filter-field">
            <label htmlFor="avail-filter">Availability</label>
            <div className="select-wrap">
              <select id="avail-filter" value={availability} onChange={(e) => setAvailability(e.target.value)}>
                {AVAILABILITY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <SlidersHorizontal className="select-chevron" aria-hidden="true" />
            </div>
          </div>

          <div className="filter-field">
            <label htmlFor="sort-filter">Sort By</label>
            <div className="select-wrap">
              <select id="sort-filter" value={sort} onChange={(e) => setSort(e.target.value)}>
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <SlidersHorizontal className="select-chevron" aria-hidden="true" />
            </div>
          </div>

          <button className="btn btn-outline filter-reset" onClick={resetFilters} aria-label="Reset all filters">
            <RotateCcw size={16} aria-hidden="true" />
            Reset
          </button>
        </div>

        {/* Result meta */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 18,
          }}
        >
          <p style={{ color: 'var(--muted)', fontSize: 14.5 }}>
            Showing <strong style={{ color: 'var(--ink)' }}>{filtered.length}</strong> doctor
            {filtered.length !== 1 ? 's' : ''}
            {specialization !== 'any' ? ` in ${specialization}` : ''}
          </p>
          {specialization !== 'any' && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {specializations
                .filter((s) => s.name !== specialization)
                .slice(0, 4)
                .map((s) => (
                  <button
                    key={s.id}
                    className="chip"
                    onClick={() => setSpecialization(s.name)}
                  >
                    {s.name}
                  </button>
                ))}
            </div>
          )}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <EmptyState
            title="No doctors found"
            message="Try adjusting your search or clearing the filters to see more doctors."
            action={
              <button className="btn btn-primary btn-sm" onClick={resetFilters}>
                Clear Filters
              </button>
            }
          />
        ) : (
          <div className="docs-grid cols-3">
            {filtered.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
