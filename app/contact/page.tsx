import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { DemoForm } from "@/app/components/demo-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Ark of Light for All Nations, 11 Kudirat Abiola Way, Alausa, Ikeja, Lagos, Nigeria.",
  alternates: { canonical: "/contact" },
};

export default function ContactUsPage() {
  return (
    <>
      <header className="phero phero-short"><Image src="/images/building-front.webp" alt="" width={1800} height={1012} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>Contact Us</span></div>
        <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>Contact us</div>
        <h1><span className="line"><span>We are ready to</span></span><span className="line"><span><em>hear from you</em></span></span></h1>
      </div></header>
      <section className="sec">
        <div className="wrap split top">
          <div>
            <div className="eyebrow rv">Contact Details</div>
            <h2 className="h2 rv rv-d1">Head Office</h2>
            <dl className="contact-card rv rv-d2" style={{ background: "none", padding: "0" }}>
              <div style={{ display: "grid", gap: "26px" }}>
                <div>
                  <dt className="eyebrow">Address</dt>
                  <dd style={{ margin: "6px 0 0", fontSize: "19px" }}>Ark of Light for All Nations<br />11 Kudirat Abiola Way, Alausa, Ikeja, Lagos, Nigeria</dd>
                </div>
                <div>
                  <dt className="eyebrow">Phone</dt>
                  <dd style={{ margin: "6px 0 0", fontSize: "19px" }}><a href="tel:+2347069980367">+234 706 998 0367</a><br /><a href="tel:+2348090111194">+234 809 011 1194</a></dd>
                </div>
                <div>
                  <dt className="eyebrow">Email</dt>
                  <dd style={{ margin: "6px 0 0", fontSize: "19px" }}><a href="mailto:info@arkoflightforallnations.com">info@arkoflightforallnations.com</a><br /><a href="mailto:office@arkoflightforallnations.com">office@arkoflightforallnations.com</a></dd>
                </div>
                <div>
                  <dt className="eyebrow">Opening Hours</dt>
                  <dd style={{ margin: "6px 0 0", fontSize: "19px" }}>Mon – Fri: 9am – 4pm</dd>
                </div>
              </div>
            </dl>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "34px" }} className="rv rv-d3"><a className="btn btn-dark" href="tel:+2347069980367">Get Appointment{" "}<span className="arrow">→</span></a>{" "}<a className="btn" style={{ border: "1px solid var(--line)" }} href="https://wa.link/etacgs" target="_blank" rel="noopener">Send Whatsapp Message</a></div>
          </div>
          <div className="form-card rv rv-d1">
            <div className="eyebrow">Contact us</div>
            <h3 className="serif" style={{ fontSize: "36px", margin: "8px 0 26px", fontWeight: "400" }}>Send us a message</h3>
            <DemoForm className="form">
              <div className="field"><label htmlFor="c-name">Name *</label><input id="c-name" required /></div>
              <div className="field"><label htmlFor="c-email">Email *</label><input id="c-email" type="email" required /></div>
              <div className="field full"><label htmlFor="c-msg">Comment or Message *</label><textarea id="c-msg" required></textarea></div>
              <div className="field full"><button className="btn btn-gold" type="submit">Send Message{" "}<span className="arrow">→</span></button></div>
            </DemoForm>
            <div className="thanks"><b>Thank you</b><p style={{ color: "var(--muted)" }}>We&apos;d love to hear from you — your message has been received.</p></div>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="map rv">
            <iframe loading="lazy" title="Map to Ark of Light for All Nations" src="https://www.google.com/maps?q=Ark+of+Light+for+All+Nations,+Kudirat+Abiola+Way,+Alausa,+Ikeja,+Lagos&amp;output=embed"></iframe>
          </div>
        </div>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap fc-grid">
          <div>
            <div className="eyebrow rv">FAQ</div>
            <h2 className="h2 rv rv-d1">Frequently Asked Questions</h2>
          </div>
          <div>
            <details className="rv" open>
              <summary>Where is Ark Of Light For all Nations Located?<i>+</i></summary>
              <p>Ark Of Light For all Nation is located at 11C Kudirat, Abiola way Alausa, Ikeja, Lagos.</p>
            </details>
            <details className="rv rv-d1">
              <summary>Who is the founder of Ark of Light For All Nations?<i>+</i></summary>
              <p>Dr. Isaiah Macwealth</p>
            </details>
            <details className="rv rv-d2">
              <summary>How do I participate in projects?<i>+</i></summary>
              <p>You can sign up as a{" "}<Link href="/volunteer" style={{ borderBottom: "1px solid var(--gold)" }}>volunteer</Link>.</p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
