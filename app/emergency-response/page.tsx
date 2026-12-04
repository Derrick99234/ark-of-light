import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Emergency Response Centre",
  description: "To provide immediate assistance and support in times of crisis, natural disasters, or humanitarian emergencies.",
  alternates: { canonical: "/emergency-response" },
};

export default function EmergencyResponseCentrePage() {
  return (
    <>
      <header className="phero "><Image src="/images/emergency-responds.webp" alt="" width={1080} height={720} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>Emergency Response Centre</span></div>
        <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>Welcome</div>
        <h1><span className="line"><span>Emergency</span></span><span className="line"><span><em>Response Centre</em></span></span></h1>
      </div></header>
      <section className="mission">
        <div className="wrap">
          <div className="eyebrow rv">Our Mission</div>
          <h2 data-words=""><span className="w">To</span> <span className="w">provide</span> <span className="w">immediate</span> <span className="w">assistance</span> <span className="w">and</span> <span className="w">support</span> <span className="w">in</span> <span className="w">times</span> <span className="w">of</span> <span className="w">crisis,</span> <span className="w">natural</span> <span className="w">disasters,</span> <span className="w">or</span> <span className="w">humanitarian</span> <span className="w">emergencies.</span></h2>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="wrap split top">
          <div className="split-media sticky rv">
            <div className="arch"><Image src="/images/emergency-medical.webp" alt="Emergency Response Centre" width={1400} height={931} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
          <div className="feat-grid" style={{ gridTemplateColumns: "1fr" }}>
            <article className="feat rv rv-d0"><span className="n">01</span><h3>Capabilities</h3><p>Trained and equipped emergency personnel, mobile resource units, medical supplies, and communication infrastructure.</p></article>
            <article className="feat rv rv-d1"><span className="n">02</span><h3>Services</h3><p>Search and rescue, medical aid, emergency shelter, food distribution, and coordination with disaster relief efforts.</p></article>
            <article className="feat rv rv-d2"><span className="n">03</span><h3>Areas of operation</h3><p>Responding to local, national, and international emergencies as needed.</p></article>
            <article className="feat rv rv-d3"><span className="n">04</span><h3>Impact</h3><p>The Emergency Response Centre acts as a first line of defense in times of crisis, bringing immediate relief and hope to those affected.</p></article>
          </div>
        </div>
      </section>
      <section className="sec sec-dark">
        <div className="wrap split">
          <div className="split-media rv">
            <div className="rounded" style={{ aspectRatio: "16/11" }}><Image src="/images/benin-outreach.webp" alt="Feeding and medical outreach in Benin City" width={1400} height={787} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
          <div><div className="eyebrow rv">From the field · November 27, 2024</div>{" "}<h2 className="h2 rv rv-d1">Feeding &amp; Medical Outreach in Benin City</h2>{" "}<p className="rv rv-d2">In addition to food distribution, a free medical outreach was conducted where beneficiaries received health check-ups, treatment, and much-needed medicated glasses.</p>{" "}<Link className="btn btn-gold rv rv-d3" href="/blog/benin-outreach">Read the story{" "}<span className="arrow">→</span></Link></div>
        </div>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap">
          <div className="sec-head"><div>
            <div className="eyebrow rv">Contact Us</div>
            <h2 className="rv rv-d1">We&apos;d Love To Hear From You</h2>
          </div><Link className="btn btn-dark rv" href="/contact">Contact us{" "}<span className="arrow">→</span></Link></div>
          <div className="info3">
            <div className="rv">
              <h4>Find us Here</h4>
              <p>Ark Of Light For All Nations<br />11C Kudirat Abiola Way, Alausa, Ikeja, Lagos</p>
            </div>
            <div className="rv rv-d1">
              <h4>Get In Touch</h4>
              <p><a href="tel:+2348037419228">+234 803 741 9228</a><br /><a href="mailto:info@arkoflightforallnations.com">info@arkoflightforallnations.com</a></p>
            </div>
            <div className="rv rv-d2">
              <h4>Opening Hours</h4>
              <p>Mon – Fri: 9am – 4pm</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
