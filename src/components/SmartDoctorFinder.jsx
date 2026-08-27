import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Send, Info, ArrowRight, Bot } from 'lucide-react';
import { recommendSpecialization } from '../services/aiService.js';
import { doctors } from '../data/doctors.js';
import DoctorCard from './DoctorCard.jsx';

const EXAMPLES = [
  'I have fever and cough',
  'I need help with skin problems',
  'My teeth have been hurting',
  'Chest pain and palpitations',
  'My child has a stomach ache',
  'Knee pain while walking',
];

export default function SmartDoctorFinder() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const run = async (text) => {
    const query = String(text || '').trim();
    if (!query) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const rec = await recommendSpecialization(query);
      setResult(rec);
    } catch {
      setError('The AI service is unavailable. Please try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  const relevantDoctors = result
    ? doctors.filter((d) => d.specialization === result.recommended).slice(0, 3)
    : [];

  return (
    <div className="ai-finder">
      <span className="section-eyebrow" style={{ background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.25)', color: '#f8c56a' }}>
        <Sparkles size={14} aria-hidden="true" />
        Smart Doctor Finder
      </span>
      <h2>Not sure which doctor you need?</h2>
      <p className="ai-sub">
        Tell us what you are looking for help with and we&rsquo;ll recommend the right
        specialization — no diagnosis, just navigation.
      </p>

      <div className="ai-input-row">
        <div className="ai-input-wrap">
          <label className="sr-only" htmlFor="ai-input">
            Describe what you need help with
          </label>
          <Sparkles aria-hidden="true" />
          <input
            id="ai-input"
            type="text"
            placeholder="What are you looking for help with?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && run(input)}
            disabled={loading}
          />
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => run(input)} disabled={loading}>
          {loading ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Analyzing...
            </>
          ) : (
            <>
              <Send aria-hidden="true" />
              Recommend Specialty
            </>
          )}
        </button>
      </div>

      <div className="ai-suggestions">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            className="ai-chip"
            onClick={() => {
              setInput(ex);
              run(ex);
            }}
            disabled={loading}
          >
            {ex}
          </button>
        ))}
      </div>

      {error && (
        <div className="ai-result" role="alert">
          <p>{error}</p>
        </div>
      )}

      {result && result.recommended && (
        <div className="ai-result" role="status">
          <span className="source">
            <Bot size={14} aria-hidden="true" />
            {result.source === 'ai'
              ? `Recommended by AI (${result.model || 'model'})`
              : 'Recommended by Smart Finder'}
          </span>
          <h3>{result.recommended}</h3>
          <p>
            Based on your description, a {result.recommended} is the most appropriate
            specialization to consult.
          </p>
          {relevantDoctors.length > 0 ? (
            <div className="docs-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              {relevantDoctors.map((d) => (
                <DoctorCard key={d.id} doctor={d} />
              ))}
            </div>
          ) : (
            <Link
              to={`/doctors?specialization=${encodeURIComponent(result.recommended)}`}
              className="btn btn-primary"
            >
              View {result.recommended}s
              <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
      )}

      <p className="ai-disclaimer">
        <Info aria-hidden="true" />
        AI suggestions are informational only and are not a medical diagnosis. Always consult a
        qualified doctor for medical advice.
      </p>
    </div>
  );
}
