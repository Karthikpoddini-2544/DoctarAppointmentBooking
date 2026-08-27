import { Link } from 'react-router-dom';
import { Star, GraduationCap, Briefcase, IndianRupee, User, CalendarCheck, CalendarDays } from 'lucide-react';
import DoctorAvatar from './DoctorAvatar.jsx';
import Tilt from './Tilt.jsx';

const AVAILABILITY_META = (doctor) => {
  if (doctor.availableDays.includes('Sat')) {
    return { label: 'Available Today', tone: 'today' };
  }
  if (doctor.availableDays.includes('Mon')) {
    return { label: 'Available Tomorrow', tone: 'soon' };
  }
  return { label: 'Available This Week', tone: 'soon' };
};

export default function DoctorCard({ doctor }) {
  const avail = AVAILABILITY_META(doctor);

  return (
    <Tilt className="tilt-wrap">
      <article className="doctor-card">
        <span className="card-shine" />
        <div className="dc-head">
          <span className={`dc-availability ${avail.tone}`}>
            <CalendarDays size={13} aria-hidden="true" />
            {avail.label}
          </span>
          <span className="dc-rating">
            <Star aria-hidden="true" />
            {doctor.rating}
          </span>
          <DoctorAvatar name={doctor.name} size={86} />
          <h3 className="dc-name">{doctor.name}</h3>
          <p className="dc-spec">{doctor.specialization}</p>
        </div>

        <div className="dc-body">
          <div className="dc-facts">
            <span className="dc-fact" title={doctor.qualification}>
              <GraduationCap aria-hidden="true" />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {doctor.qualification}
              </span>
            </span>
            <span className="dc-fact">
              <Briefcase aria-hidden="true" />
              {doctor.experience} Yrs Exp
            </span>
            <span className="dc-fact">
              <User aria-hidden="true" />
              {doctor.hospital}
            </span>
            <span className="dc-fact">
              <CalendarCheck aria-hidden="true" />
              {doctor.availableDays.length} days/week
            </span>
          </div>

          <div className="dc-fee">
            <IndianRupee size={15} style={{ color: 'var(--accent-strong)' }} aria-hidden="true" />
            <strong>{doctor.fee}</strong>
            <span>Consultation fee</span>
          </div>

          <div className="dc-actions">
            <Link to={`/doctors/${doctor.id}`} className="btn btn-outline btn-sm">
              View Profile
            </Link>
            <Link
              to="/booking"
              state={{ doctorId: doctor.id }}
              className="btn btn-primary btn-sm"
            >
              Book
            </Link>
          </div>
        </div>
      </article>
    </Tilt>
  );
}
