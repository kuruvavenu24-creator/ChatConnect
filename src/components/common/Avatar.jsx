import defaultAvatar from '../../assets/default-avatar.svg';
import defaultGroupAvatar from '../../assets/default-group.svg';

export function Avatar({
  src,
  alt,
  variant = 'user',
  size = 'md',
  status,
  className = '',
}) {
  const fallback = variant === 'group' ? defaultGroupAvatar : defaultAvatar;
  const variantClass =
    variant === 'group'
      ? 'group-avatar'
      : size === 'lg'
        ? 'profile-avatar'
        : size === 'sm'
          ? 'sender-avatar'
          : 'user-avatar';

  return (
    <span className={`avatar-wrapper avatar-${size} ${className}`.trim()}>
      <img src={src || fallback} alt={alt} className={variantClass} />
      {status && (
        <span
          className={`avatar-presence-dot presence-${status}`}
          aria-hidden="true"
          title={status}
        />
      )}
    </span>
  );
}
