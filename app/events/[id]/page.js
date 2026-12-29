import { notFound } from "next/navigation";
import C from "@/lib/config";
import { getEvents, todayISO, pretty, imgSrc, safeUrl, calendarUrl } from "@/lib/events";
import SignupForm, { Field } from "@/components/SignupForm";
import { NAME, PHONE, ABOUT } from "@/lib/rules";
import { register } from "@/app/actions";

export const revalidate = 300;
export const generateStaticParams = () => [];
const find = async params => { const { id } = await params; return (await getEvents()).find(e => e.id === id); };

export async function generateMetadata({ params }) {
  const e = await find(params);
  return e ? { description: e.description || `Register for ${e.title} in ${C.city}.` } : {};
}

export default async function Event({ params }) {
  const e = await find(params);
  if (!e) notFound();
  const open = e.date >= todayISO();
  const questions = /vision/i.test(e.title) ? C.registerQuestions : [];
  return (
    <div className="wrap page cols">
      <div>
        <h1>{e.title}</h1>
        <dl>
          <dt>When</dt><dd>{pretty(e.date)}{e.time && `, ${e.time}`}</dd>
          {e.venue && <><dt>Where</dt><dd>{e.venue}</dd></>}
          {e.price && <><dt>Price</dt><dd>{e.price}</dd></>}
        </dl>
        {e.description && <p className="lead">{e.description}</p>}
        {open && <p><a className="btn" href={calendarUrl(e)}>Add to Google Calendar</a></p>}
        {e.image && <img className="poster" src={imgSrc(e.image)} alt={e.title} />}
      </div>
      {open ? (
        <SignupForm action={register.bind(null, e.id)} button="Reserve my spot" done={["You're on the list.", "We've got your registration and will confirm your spot on WhatsApp."]} doneLink={safeUrl(e.link)}>
          {[
            <Field key="name" label="Full name" name="name" {...NAME} autoComplete="name" />,
            <Field key="phone" label="Phone number (WhatsApp preferred)" name="phone" type="tel" {...PHONE} autoComplete="tel" placeholder="+91 98765 43210…" />,
            <Field key="city" label="City" name="city" options={C.cities} />,
            ...questions.map(([name, label, attrs]) => <Field key={name} label={label} name={name} rows={attrs.rows} {...ABOUT} maxLength={attrs.maxlength} />)
          ]}
        </SignupForm>
      ) : <p className="card">Registration for this event has closed.</p>}
    </div>
  );
}
