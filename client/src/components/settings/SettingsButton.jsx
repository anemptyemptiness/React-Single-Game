export function SettingsButton({ onClick, hasMenuError, className, title }) {
  return (
    <>
      <button
        onClick={onClick}
        className={`${className} ${hasMenuError ? "text-red-500" : "text-green-500"}`}
        disabled={hasMenuError}
      >
        {title}
      </button>
    </>
  );
}
