import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Counter } from "@/app/components/counter";

export const metadata: Metadata = {
  title: "Ark Food Bank",
  description: "The Ark Food Bank: to train, provide food and relief items to 20,000 less privileged families every year.",
  alternates: { canonical: "/food-bank" },
};

export default function ArkFoodBankPage() {
  return (
    <>
      <header className="phero "><Image src="/images/pantry-hall.webp" alt="" width={1280} height={673} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>Food Bank</span></div>
        <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>Welcome to</div>
        <h1><span className="line"><span>ARK Food</span></span><span className="line"><span><em>Bank</em></span></span></h1>
        <p className="fade-in">We are on a mission to build a world-class food bank storage system</p>
      </div></header>
      <section className="sec">
        <div className="wrap split">
          <div><Image src="/images/food-bank-logo.webp" alt="Ark Food Bank" width={1400} height={851} sizes="(max-width: 1000px) 100vw, 50vw" className="rv" style={{ width: "150px", marginBottom: "20px" }} />{" "}<h2 className="h2 rv rv-d1">We are on a mission to build a world-class{" "}<em>food bank storage system</em></h2>{" "}<div className="mv" style={{ marginTop: "30px" }}>
            <div className="rv rv-d2" style={{ borderColor: "var(--line)" }}>
              <h4 style={{ color: "var(--gold)" }}>Mission</h4>
              <p style={{ color: "var(--muted)" }}>To train, provide food and relief items to 20,000 less privileged families every year.</p>
            </div>
            <div className="rv rv-d3" style={{ borderColor: "var(--line)" }}>
              <h4 style={{ color: "var(--gold)" }}>Vision</h4>
              <p style={{ color: "var(--muted)" }}>To lift less privileged Nigerians from poverty through training and Mentorship while providing food to alleviate hunger.</p>
            </div>
          </div></div>
          <div className="split-media rv">
            <div className="arch"><Image src="/images/opening-2.webp" alt="Stocked shelves at the Ark Food Bank" width={1400} height={934} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
        </div>
      </section>
      <section className="sec sec-dark">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow rv">Ark Food Bank</div>
              <h2 className="rv rv-d1">Our Profile</h2>
            </div>
          </div>
          <div className="feat-grid four">
            <article className="feat rv"><span className="n">01</span><h3>Inventory</h3><p>A diverse selection of non-perishable and perishable food items, sourced through donations and partnerships.</p></article>
            <article className="feat rv rv-d1"><span className="n">02</span><h3>Distribution</h3><p>Efficient and compassionate distribution system reaching individuals, families, and community organizations.</p></article>
            <article className="feat rv rv-d2"><span className="n">03</span><h3>Additional services</h3><p>Nutritional education, cooking workshops, and referrals to social services.</p></article>
            <article className="feat rv rv-d3"><span className="n">04</span><h3>Impact</h3><p>Food security is a basic human right. The Food Bank ensures essential nourishment, fostering health, well-being, and the ability to thrive.</p></article>
          </div>
          <div className="eyebrow rv" style={{ margin: "90px 0 20px" }}>What we have done So far · We have proven data of our work</div>
          <div className="stat-row three">
            <div className="rv"><Counter to={2500} /><b><sup>+</sup></b><small>Beneficiaries</small></div>
            <div className="rv rv-d1"><Counter to={10} /><b><sup>+</sup></b><small>Countries</small></div>
            <div className="rv rv-d2"><Counter to={100} /><b><sup>+</sup></b><small>Volunteers</small></div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><div>
            <div className="eyebrow rv">Open Pantry Day</div>
            <h2 className="rv rv-d1">Our Projects</h2>
          </div><Link className="link rv" href="/blog">Latest Projects{" "}<span className="arrow">→</span></Link></div>
          <div className="gal" data-lightbox>
            <figure className="rv rv-d0"><Image src="/images/pantry-joy.webp" alt="Ark Food Bank Open Pantry Day" width={1280} height={796} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d1"><Image src="/images/gal-3.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={871} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d2"><Image src="/images/pantry-shelves.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={869} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d0"><Image src="/images/gal-1.webp" alt="Ark Food Bank Open Pantry Day" width={1280} height={797} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d1"><Image src="/images/pantry-mother.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={931} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d2"><Image src="/images/gal-4.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={871} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d0"><Image src="/images/pantry-packing.webp" alt="Ark Food Bank Open Pantry Day" width={1280} height={796} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d1"><Image src="/images/gal-5.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={871} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d2"><Image src="/images/pantry-family.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={931} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d0"><Image src="/images/gal-6.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={871} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d1"><Image src="/images/gal-9.webp" alt="Ark Food Bank Open Pantry Day" width={1280} height={796} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d2"><Image src="/images/pantry-women.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={933} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d0"><Image src="/images/gal-7.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={871} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d1"><Image src="/images/gal-2.webp" alt="Ark Food Bank Open Pantry Day" width={1080} height={671} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d2"><Image src="/images/gal-8.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={871} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d0"><Image src="/images/pantry-smile.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={869} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d1"><Image src="/images/gal-10.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={869} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
            <figure className="rv rv-d2"><Image src="/images/pantry-queue.webp" alt="Ark Food Bank Open Pantry Day" width={1400} height={869} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></figure>
          </div>
        </div>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap fc-grid">
          <div>
            <div className="eyebrow rv">FAQ</div>
            <h2 className="h2 rv rv-d1">Frequently Asked Question</h2>
          </div>
          <div>
            <details className="rv" open>
              <summary>Where is Ark of Light Food bank Storage Located?<i>+</i></summary>
              <p>11C Kudirat Abiola Way, Alausa, Ikeja, Lagos, Nigeria.</p>
            </details>
            <details className="rv rv-d1">
              <summary>Who is the Convener Of the Ark Of Light Food Bank Storage?<i>+</i></summary>
              <p>Dr. Isaiah Macwealth.{" "}<Link href="/prophet" style={{ borderBottom: "1px solid var(--gold)" }}>Read more here</Link></p>
            </details>
            <details className="rv rv-d2">
              <summary>How to become a beneficiary?<i>+</i></summary>
              <p>Call us:{" "}<a href="tel:+2348037419228">+234 803 741 9228</a>{" "}· Email:{" "}<a href="mailto:info@arkoflightforallnations.com">info@arkoflightforallnations.com</a></p>
            </details>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta-band rv"><div>
            <div className="eyebrow">Ark Of Light Food Bank</div>
            <h2>Become a Volunteer</h2>
          </div>{" "}<Link className="btn btn-gold" href="/volunteer">Volunteer{" "}<span className="arrow">→</span></Link></div>
        </div>
      </section>
    </>
  );
}
