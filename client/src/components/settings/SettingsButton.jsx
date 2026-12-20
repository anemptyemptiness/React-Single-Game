export function SettingsButton({ onClick, hasButtonChanges, className, title }) {
  return (
    <>
      <button
        onClick={onClick}
        className={className}
        disabled={hasButtonChanges !== undefined ? !hasButtonChanges : undefined}
      >
        {title}
      </button>
    </>
  );
}
