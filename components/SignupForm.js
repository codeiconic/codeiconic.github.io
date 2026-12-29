"use client";
import { startTransition, useActionState } from "react";

export function Field({ label, name, rows, options, ...attrs }) {
  if (options) return <label>{label}<select name={name} required defaultValue="" {...attrs}><option value="" disabled>Choose one</option>{options.map(o => <option key={o}>{o}</option>)}</select></label>;
  const Tag = rows ? "textarea" : "input";
  return <label>{label}<Tag name={name} rows={rows} required {...attrs} /></label>;
}

export default function SignupForm({ action, button, done, doneLink, children }) {
  const [state, submit, pending] = useActionState(action, {});
  if (state.ok) return <div className="card" role="status"><h2>{done[0]}</h2><p>{done[1]}</p>{doneLink && <p><a className="btn solid" href={doneLink}>Payment and details</a></p>}</div>;
  // Submitting by hand stops React clearing the fields, so an error doesn't lose what was typed. Without JS, `action` still works.
  const onSubmit = e => { e.preventDefault(); const data = new FormData(e.currentTarget); startTransition(() => submit(data)); };
  return (
    <form className="card form" action={submit} onSubmit={onSubmit}>
      {children}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state.error && <p className="bad" role="alert">{state.error}</p>}
      <button className="btn solid" disabled={pending}>{pending ? "Sending…" : button}</button>
    </form>
  );
}
