import Link from 'next/link';
import CompareButton from '@/components/CompareButton';
import SchoolImage from '@/components/SchoolImage';
import { reviewDate, schoolPath, type School } from '@/lib/data';

export default function SchoolCard({ school, compact = false }: { school: School; compact?: boolean }) {
  const featured = Boolean(school.featured) && !compact;
  return (
    <article className={`${compact ? 'card school-card' : 'result-card'}${featured ? ' featured' : ''} clickable-card`}>
      <SchoolImage
        school={school}
        className="school-photo"
        sizes={compact ? '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px' : '(max-width: 640px) 100vw, 220px'}
      />
      <div className="result-body">
        <div className="card-top">
          <span className={featured ? 'micro-badge' : 'eyebrow'}>{featured ? 'Featured school' : 'Verified listing'}</span>
          <span className="muted">{school.area}</span>
        </div>
        <h3>
          <Link className="stretched-link" href={schoolPath(school)}>
            {school.name}
          </Link>
        </h3>
        <p>
          {school.board} • {school.classes} • {school.type}
        </p>
        {!compact && (
          <>
            <p>{school.summary}</p>
            <div className="facts">
              <span className="fact">
                {school.rating ? `${school.rating} Google rating, ${school.reviews} reviews` : 'Google Maps listing'}
              </span>
              <span className="fact">
                {school.feeStatus === 'published' ? 'Published fee reference' : 'Confirm current fees'}
              </span>
            </div>
          </>
        )}
        <div className="result-actions">
          <CompareButton id={school.id} />
        </div>
        <span className="source-note">
          Campus image and summary from official school sources. Google Maps snapshot: {reviewDate(school)}.
        </span>
      </div>
    </article>
  );
}
