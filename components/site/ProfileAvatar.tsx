export function ProfileAvatar({ className }: { className: string }) {
  return (
    <span className={className} aria-hidden="true">
      <img className="profileAvatarImage" src="/images/mia-profile.jpg" alt="" />
    </span>
  );
}
