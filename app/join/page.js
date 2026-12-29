import C from "@/lib/config";
import { whatsapp } from "@/lib/links";
import SignupForm, { Field } from "@/components/SignupForm";
import { NAME, PHONE, EMAIL, ABOUT } from "@/lib/rules";
import { join } from "@/app/actions";

export const metadata = { description: "Join code:iconic for free and hear about every event." };

export default function Join() {
  return (
    <div className="wrap page narrow">
      <h1>Join <em>free</em></h1>
      <p className="lead">The quickest way is a WhatsApp message. The form works too.</p>
      <p><a className="btn solid" href={whatsapp(C.phone, "Hi code:iconic, I'd like to join.")}>Join on WhatsApp</a></p>
      <SignupForm action={join} button="Join for free" done={["Welcome in.", "Thanks for joining. We'll be in touch soon."]}>
        {[
          <Field key="name" label="Full name" name="name" {...NAME} autoComplete="name" />,
          <Field key="email" label="Email" name="email" type="email" spellCheck={false} {...EMAIL} autoComplete="email" />,
          <Field key="phone" label="Phone number (WhatsApp preferred)" name="phone" type="tel" {...PHONE} autoComplete="tel" placeholder="+91 98765 43210…" />,
          <Field key="city" label="City" name="city" options={C.cities} />,
          <Field key="message" label="Tell us a little about yourself" name="message" rows={4} {...ABOUT} maxLength={500} placeholder="What you love doing, what you want to try…" />
        ]}
      </SignupForm>
    </div>
  );
}
