import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Sanctuary of Refuge, Food Bank Storage and Emergency Response Centre at the Ark of Light for All Nations.",
  alternates: { canonical: "/services" },
};

export default function OurServicesPage() {
  return (
    <>
      <header className="phero phero-short"><Image src="/images/worship-6.webp" alt="" width={1357} height={906} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>Services</span></div>
        <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>#Arkoflightforallnation</div>
        <h1><span className="line"><span>Our</span></span><span className="line"><span><em>Services</em></span></span></h1>
      </div></header>
      <section className="sec">
        <div className="wrap split">
          <div className="split-media rv">
            <div className="arch"><Image src="/images/worship-2.webp" alt="Sanctuary of Refuge" width={1121} height={841} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
          <div><span className="rv" style={{ fontFamily: "var(--serif)", fontSize: "72px", color: "var(--gold)", lineHeight: "1" }}>01</span>{" "}<h2 className="h2 rv rv-d1">Sanctuary of Refuge</h2>{" "}<p className="rv rv-d2" style={{ color: "var(--muted)", fontSize: "20px" }}><b style={{ color: "var(--ink)" }}>Mission:</b>{" "}To provide a safe haven for individuals and families escaping conflict, persecution, natural disasters and displacement.</p>{" "}<Link className="btn btn-dark rv rv-d3" href="/sanctuary-of-refuge">Learn More{" "}<span className="arrow">→</span></Link></div>
        </div>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap split">
          <div><span className="rv" style={{ fontFamily: "var(--serif)", fontSize: "72px", color: "var(--gold)", lineHeight: "1" }}>02</span>{" "}<h2 className="h2 rv rv-d1">Food Bank Storage</h2>{" "}<p className="rv rv-d2" style={{ color: "var(--muted)", fontSize: "20px" }}><b style={{ color: "var(--ink)" }}>Mission:</b>{" "}To train, provide food and relief items to 20,000 less privileged families every year.</p>{" "}<Link className="btn btn-dark rv rv-d3" href="/food-bank">Learn More{" "}<span className="arrow">→</span></Link></div>
          <div className="split-media rv">
            <div className="rounded"><Image src="/images/pantry-shelves.webp" alt="Food Bank Storage" width={1400} height={869} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <div className="split-media rv">
            <div className="arch"><Image src="/images/emergency-medical.webp" alt="Emergency Response Centre" width={1400} height={931} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
          <div><span className="rv" style={{ fontFamily: "var(--serif)", fontSize: "72px", color: "var(--gold)", lineHeight: "1" }}>03</span>{" "}<h2 className="h2 rv rv-d1">Emergency Response Centre</h2>{" "}<p className="rv rv-d2" style={{ color: "var(--muted)", fontSize: "20px" }}><b style={{ color: "var(--ink)" }}>Mission:</b>{" "}To provide immediate assistance and support in times of crisis, natural disasters, or humanitarian emergencies.</p>{" "}<Link className="btn btn-dark rv rv-d3" href="/emergency-response">Learn More{" "}<span className="arrow">→</span></Link></div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="wrap">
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
