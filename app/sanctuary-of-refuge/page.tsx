import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Sanctuary of Refuge",
  description: "Our Mission is to provide a safe haven for individuals and families escaping conflict, persecution, natural disasters and displacement.",
  alternates: { canonical: "/sanctuary-of-refuge" },
};

export default function SanctuaryOfRefugePage() {
  return (
    <>
      <header className="phero "><Image src="/images/worship-1.webp" alt="" width={1800} height={1013} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>Sanctuary of Refuge</span></div>
        <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>Welcome</div>
        <h1><span className="line"><span>Sanctuary</span></span><span className="line"><span><em>of Refuge</em></span></span></h1>
      </div></header>
      <section className="mission">
        <div className="wrap">
          <div className="eyebrow rv">Our Mission</div>
          <h2 data-words=""><span className="w">Our</span> <span className="w">Mission</span> <span className="w">is</span> <span className="w">to</span> <span className="w">provide</span> <span className="w">a</span> <span className="w">safe</span> <span className="w">haven</span> <span className="w">for</span> <span className="w">individuals</span> <span className="w">and</span> <span className="w">families</span> <span className="w">escaping</span> <span className="w">conflict,</span> <span className="w">persecution,</span> <span className="w">natural</span> <span className="w">disasters</span> <span className="w">and</span> <span className="w">displacement.</span></h2>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="wrap split top">
          <div className="split-media sticky rv">
            <div className="arch"><Image src="/images/sanctuary-clothing.webp" alt="Sanctuary of Refuge" width={1400} height={934} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
          <div className="feat-grid" style={{ gridTemplateColumns: "1fr" }}>
            <article className="feat rv rv-d0"><span className="n">01</span><h3>Facilities</h3><p>Secure and welcoming accommodations, communal spaces, dedicated staff, access to mental health services, legal aid, and cultural support.</p></article>
            <article className="feat rv rv-d1"><span className="n">02</span><h3>Programs</h3><p>Trauma-informed care, life skills workshops.</p></article>
            <article className="feat rv rv-d2"><span className="n">03</span><h3>Eligibility</h3><p>Open to individuals and families seeking refuge, regardless of nationality, ethnicity, or religion.</p></article>
            <article className="feat rv rv-d3"><span className="n">04</span><h3>Impact</h3><p>Offering a safe haven not only protects individuals but provides the first step toward rebuilding their lives with dignity and hope.</p></article>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow rv">Weekly Worship</div>
              <h2 className="rv rv-d1">Vibrant worship every week</h2>
            </div>
          </div>
          <p className="rv rv-d2" style={{ color: "var(--muted)", fontSize: "20px", maxWidth: "760px", margin: "-20px 0 40px" }}>To host vibrant worship every week, where people from all walks of life meet to fellowship with God&apos;s word in an atmosphere of joy and faith.</p>
          <div className="gal" data-lightbox>
            <figure className="rv"><Image src="/images/worship-3.webp" alt="Worship at the Ark" width={1400} height={788} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d1"><Image src="/images/worship-4.webp" alt="Worship at the Ark" width={1266} height={949} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d2"><Image src="/images/worship-5.webp" alt="Worship at the Ark" width={1371} height={1028} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv"><Image src="/images/children-church.webp" alt="Children church" width={1277} height={958} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d1"><Image src="/images/worship-glory.webp" alt="Worship at the Ark" width={1400} height={934} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d2"><Image src="/images/worship-6.webp" alt="Worship at the Ark" width={1357} height={906} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
          </div>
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
