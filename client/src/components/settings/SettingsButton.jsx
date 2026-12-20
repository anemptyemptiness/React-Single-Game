export function SettingsButton({ onClick, hasButtonChanges, className, title }) {
  return (
    <>
      <button
        onClick={onClick}
        className={`${className} ${!hasButtonChanges ? "text-red-500" : "text-green-500"}`}
        disabled={!hasButtonChanges}
      >
        {title}
      </button>
    </>
  );
}
