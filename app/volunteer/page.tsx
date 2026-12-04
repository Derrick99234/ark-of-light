import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { DemoForm } from "@/app/components/demo-form";

export const metadata: Metadata = {
  title: "Become a Volunteer",
  description: "Volunteer with the Ark Of Light Food Bank and Onesound Charity.",
  alternates: { canonical: "/volunteer" },
};

export default function BecomeAVolunteerPage() {
  return (
    <>
      <header className="phero phero-short"><Image src="/images/opening-1.webp" alt="" width={1400} height={934} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>Volunteer</span></div>
        <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>Ark Of Light Food Bank</div>
        <h1><span className="line"><span>Become a</span></span><span className="line"><span><em>Volunteer</em></span></span></h1>
      </div></header>
      <section className="sec">
        <div className="wrap split top">
          <div className="sticky">
            <div className="eyebrow rv">1,500+ Volunteers</div>
            <h2 className="h2 rv rv-d1">How do I participate in projects?</h2>
            <p className="rv rv-d2" style={{ color: "var(--muted)", fontSize: "20px" }}>You can sign up as a volunteer.</p>
            <p className="pro-quote rv rv-d3" style={{ fontSize: "24px" }}>Special thanks to our dedicated Volunteers on whose shoulders Organization and coordination rested that day. They served with such humility and cheerfulness in their hearts.</p>
            <div className="rounded rv rv-d3" style={{ aspectRatio: "16/10", marginTop: "30px" }}><Image src="/images/opening-3.webp" alt="Ark Food Bank volunteers" width={1400} height={934} sizes="(max-width: 1000px) 100vw, 50vw" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
          </div>
          <div className="form-card rv rv-d1">
            <DemoForm className="form">
              <div className="field full"><label htmlFor="v-email">Email Address</label><input id="v-email" type="email" required /></div>
              <div className="field full"><label htmlFor="v-name">Full Name</label><input id="v-name" required /></div>
              <div className="field full"><label htmlFor="v-addr">Residential Address</label><input id="v-addr" /></div>
              <div className="field"><label htmlFor="v-state">State of Residence</label><input id="v-state" /></div>
              <div className="field"><label htmlFor="v-country">Country</label><select id="v-country"><option>Nigeria</option><option>Ghana</option><option>South Africa</option><option>United Kingdom</option><option>United States</option><option>Canada</option><option>Other</option></select></div>
              <div className="field"><label htmlFor="v-phone">Phone Number</label><input id="v-phone" type="tel" /></div>
              <div className="field"><label htmlFor="v-phone2">Additional Phone Number{" "}<small>(optional)</small></label><input id="v-phone2" type="tel" /></div>
              <div className="field"><label htmlFor="v-ig">Instagram Handle</label><input id="v-ig" /></div>
              <div className="field"><label htmlFor="v-fb">Facebook Handle</label><input id="v-fb" /></div>
              <div className="field full"><label>Shirt Size</label><div className="choice"><label><input type="radio" name="size" /><span>M</span></label><label><input type="radio" name="size" /><span>L</span></label><label><input type="radio" name="size" /><span>XL</span></label><label><input type="radio" name="size" /><span>XXL</span></label></div></div>
              <div className="field full"><label>Are you available for an impromptu outreach?</label><div className="choice"><label><input type="radio" name="avail" /><span>Yes</span></label><label><input type="radio" name="avail" /><span>No</span></label></div></div>
              <div className="field"><label htmlFor="v-occ">Occupation</label><input id="v-occ" /></div>
              <div className="field"><label htmlFor="v-emp">Employer</label><input id="v-emp" /></div>
              <div className="field full"><label htmlFor="v-why">Why do you want to volunteer with Onesound Charity</label><textarea id="v-why"></textarea></div>
              <div className="field"><label htmlFor="v-bday">Birthday</label><input id="v-bday" type="date" /></div>
              <div className="field full"><button className="btn btn-gold" type="submit">Submit Form{" "}<span className="arrow">→</span></button></div>
            </DemoForm>
            <div className="thanks"><b>Thank you</b><p style={{ color: "var(--muted)" }}>Your form has been received.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
