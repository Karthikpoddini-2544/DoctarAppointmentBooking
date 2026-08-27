import { memo } from 'react';
import { generateAvatarUrl, getInitials } from '../utils/avatar.js';

function DoctorAvatar({ name, size = 86, className = '' }) {
  const url = generateAvatarUrl(name, size * 2);
  return (
    <div
      className={`dc-avatar ${className}`}
      style={{ width: size, height: size, borderRadius: '50%' }}
      aria-hidden="true"
    >
      <img src={url} alt="" width={size} height={size} loading="lazy" />
    </div>
  );
}

export { getInitials };
export default memo(DoctorAvatar);
