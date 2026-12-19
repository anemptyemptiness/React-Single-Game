export function SettingsButton({ onClick, isDisabled, className, title }) {
  return (
    <>
      <button onClick={onClick} className={className} disabled={isDisabled}>
        {title}
      </button>
    </>
  );
}
