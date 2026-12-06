export default function Flash({ ok, error }: { ok?: string; error?: string }) {
  if (!ok && !error) return null;
  return (
    <>
      {ok && <p className="ac-alert ok" role="status">{ok.slice(0, 300)}</p>}
      {error && <p className="ac-alert err" role="alert">{error.slice(0, 300)}</p>}
    </>
  );
}
