import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Counter } from "@/app/components/counter";

export const metadata: Metadata = {
  title: "About Us",
  description: "Ark of Light for all Nations is the global headquarters of the ministry of Prophet Isaiah Macwealth, launched on the 11th of November 2023.",
  alternates: { canonical: "/about" },
};

export default function AboutUsPage() {
  return (
    <>
      <header className="phero "><Image src="/images/building-street.webp" alt="" width={1800} height={1012} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>About</span></div>
        <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>About Us</div>
        <h1><span className="line"><span>About Ark of Light</span></span><span className="line"><span><em>For All Nations</em></span></span></h1>
      </div></header>
      <section className="mission">
        <div className="wrap">
          <div className="eyebrow rv">#Arkoflightforallnations</div>
          <h2 data-words=""><span className="w">Ark</span> <span className="w">of</span> <span className="w">Light</span> <span className="w">for</span> <span className="w">all</span> <span className="w">Nations</span> <span className="w">is</span> <span className="w">the</span> <span className="w">global</span> <span className="w">headquarters</span> <span className="w">of</span> <span className="w">the</span> <span className="w">ministry</span> <span className="w">of</span> <span className="w">Prophet</span> <span className="w">Isaiah</span> <span className="w">Macwealth,</span> <span className="w">launched</span> <span className="w">on</span> <span className="w">the</span> <span className="w">11th</span> <span className="w">of</span> <span className="w">November</span> <span className="w">2023</span> <span className="w">as</span> <span className="w">a</span> <span className="w">base</span> <span className="w">for</span> <span className="w">his</span> <span className="w">global</span> <span className="w">ministry</span> <span className="w">operations,</span> <span className="w">missions,</span> <span className="w">and</span> <span className="w">charity.</span></h2>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="wrap split">
          <div className="split-media rv">
            <div className="arch"><Image src="/images/building-aerial.webp" alt="Aerial view of the Ark of Light for All Nations" width={1800} height={1265} sizes="(max-width: 1000px) 100vw, 50vw" data-parallax style={{ height: "115%" }} /></div>
          </div>
          <div className="prose prose-lg">
            <div className="eyebrow rv">The Facility</div>
            <h2 className="h2 rv rv-d1">A sanctuary of refuge, food bank and{" "}<em>emergency response center</em></h2>
            <p className="rv rv-d2">The facility which sits on almost 9,000 square meters of prime property located in the high value commercial area of Oregun, Ikeja, serves as a sanctuary of refuge, food bank and emergency response center for local, national and international charity efforts.</p>
            <p className="rv rv-d2">The multi-billion Naira facility has a combined capacity of 10,000 worshippers in its multi-roomed auditoriums, hosting thousands of worshippers weekly while housing a Food and Emergency Bank that serves various communities in Lagos and environs with free food, clothing, and emergency supplies.</p>
          </div>
        </div>
      </section>
      <section className="sec sec-dark">
        <div className="wrap">
          <div className="stat-row">
            <div className="rv"><Counter to={10000} /><small>Worshippers capacity</small></div>
            <div className="rv rv-d1"><Counter to={9000} /><b><sup>m²</sup></b><small>Of prime property</small></div>
            <div className="rv rv-d2"><Counter to={30} /><b><sup>+</sup></b><small>Nations at the G3 Intl. Conference</small></div>
            <div className="rv rv-d3"><Counter to={4} /><small>Continents represented</small></div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split top">
          <div className="sticky">
            <div className="eyebrow rv">Amenities</div>
            <h2 className="h2 rv rv-d1">This architectural landmark which features iconic arches, 100% paved floors, and beautiful garden scenery also houses</h2>
            <p className="rv rv-d2" style={{ color: "var(--muted)" }}>…and other amenities for a serene atmosphere of prayer, fellowship and worship.</p>
          </div>
          <ul className="amen-list">
            <li className="rv"><span>01</span>Bible School</li>
            <li className="rv"><span>02</span>Tuition Free Primary &amp; Secondary Schools</li>
            <li className="rv"><span>03</span>Music Recording Studios</li>
            <li className="rv"><span>04</span>Conference Rooms</li>
            <li className="rv"><span>05</span>Prayer Mountain</li>
            <li className="rv"><span>06</span>Lounges &amp; Lodges</li>
            <li className="rv"><span>07</span>Multipurpose Event Halls</li>
            <li className="rv"><span>08</span>Christian Bookshop</li>
          </ul>
        </div>
      </section>
      <section className="facilities" style={{ paddingTop: "0" }}>
        <div className="wrap sec-head">
          <div>
            <div className="eyebrow rv">Spiritual Spaces · Community &amp; Relaxation Areas</div>
            <h2 className="rv rv-d1">Facilities</h2>
          </div>
          <div className="track-ctrl"><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button></div>
        </div>
        <div className="track">
          <figure className="fac">
            <div className="ph"><Image src="/images/worship-3.webp" alt="Main auditorium" width={1400} height={788} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Multi-roomed Auditoriums</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/bible-class.webp" alt="Bible School" width={1400} height={932} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Bible School</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/prayer-garden.webp" alt="Prayer garden" width={1400} height={758} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Prayer Garden</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/bookshop.webp" alt="Christian Bookshop" width={1400} height={1050} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Christian Bookshop</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/prophets-lounge-2.webp" alt="Lounge" width={1400} height={1050} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Lounges &amp; Lodges</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/board-room.webp" alt="Board room" width={1400} height={838} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Conference Rooms</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/dining.webp" alt="Dining area" width={1400} height={746} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Dining Area</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/reception-area.webp" alt="Reception area" width={1400} height={1050} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Reception Area</h4>
          </figure>
        </div>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap split">
          <div className="prose prose-lg">
            <div className="eyebrow rv">G3 Intl. Conference</div>
            <h2 className="h2 rv rv-d1">Visitors from many parts of the world</h2>
            <p className="rv rv-d2">Since its launch in November 2023, the Ark of Light for all Nations has received visitors from many parts of the world who have come to witness the grace of God, including at the annual Greater Glory Gathering (G3) Intl. Conference which had guests and delegates from over 30 nations and 4 continents in attendance.</p>
            <p className="rv rv-d3">To attend conferences at the Ark of Light for all Nations or to access the annual programme itinerary, please visit{" "}<a href="https://www.arkoflightforallnations.org" style={{ color: "var(--ink)", borderBottom: "1px solid var(--gold)" }}>www.arkoflightforallnations.org</a></p>
          </div>
          <div className="split-media rv">
            <div className="rounded" style={{ aspectRatio: "5/4" }}><Image src="/images/worship-glory.webp" alt="Greater Glory Gathering at the Ark of Light" width={1400} height={934} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><div>
            <div className="eyebrow rv">#Arkoflightforallnation</div>
            <h2 className="rv rv-d1">Our Services</h2>
          </div><Link className="link rv" href="/services">Our Services{" "}<span className="arrow">→</span></Link></div>
          <div className="feat-grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}><Link className="feat rv" href="/sanctuary-of-refuge"><span className="n">01</span><h3>Sanctuary of Refuge</h3><p>To host vibrant worship every week, where people from all walks of life meet to fellowship with God&apos;s word in an atmosphere of joy and faith.</p></Link>{" "}<Link className="feat rv rv-d1" href="/food-bank"><span className="n">02</span><h3>Food Bank Storage</h3><p>To train, provide food and relief items to 20,000 less privileged families every year.</p></Link>{" "}<Link className="feat rv rv-d2" href="/emergency-response"><span className="n">03</span><h3>Emergency Response Centre</h3><p>To provide immediate assistance and support in times of crisis, natural disasters, or humanitarian emergencies.</p></Link></div>
        </div>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap split top">
          <div>
            <div className="eyebrow rv">The Isaiah Wealth Initiative</div>
            <h2 className="h2 rv rv-d1">OneSound Charity &amp; TIWI</h2>
            <p className="rv rv-d2" style={{ color: "var(--muted)", fontSize: "19px" }}>Ark food bank lagos is operated by OneSound Charity, an arm of The Isaiah Wealth Initiative (TIWI), which also operates through other arms to provide humanitarian interventions targeted at the less privileged, especially women and children in the society. These include:</p>
          </div>
          <ul className="tags rv rv-d2">
            <li>Barnabas</li>
            <li>Five Loaves</li>
            <li>City Inner Missions</li>
            <li>Father&apos;s Orphanage</li>
            <li>Healing Care</li>
            <li>Paul &amp; Silas Foundation</li>
            <li>Trusted Friends</li>
            <li>Love Makeover</li>
            <li>Lifted</li>
            <li>The Empowerment Network</li>
            <li>Pact for Israel</li>
            <li>Elders Support Programme</li>
            <li>First World Africa</li>
            <li>Joint Church Action</li>
            <li>Youth Empowerment</li>
          </ul>
        </div>
      </section>
      <section className="sec sec-dark">
        <div className="wrap">
          <div className="eyebrow rv" style={{ marginBottom: "20px" }}>We Are Transforming Communities Across the Globe</div>
          <div className="stat-row">
            <div className="rv"><Counter to={5000} /><b><sup>+</sup></b><small>Beneficiaries</small></div>
            <div className="rv rv-d1"><Counter to={1500} /><b><sup>+</sup></b><small>Volunteers</small></div>
            <div className="rv rv-d2"><Counter to={20} /><b><sup>+</sup></b><small>Successful Projects</small></div>
            <div className="rv rv-d3"><Counter to={25} /><small>Countries Covered</small></div>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta-band rv"><div>
            <div className="eyebrow">Head Office</div>
            <h2>Plan to Visit</h2>
          </div>{" "}<Link className="btn btn-gold" href="/contact">Contact Us{" "}<span className="arrow">→</span></Link></div>
        </div>
      </section>
    </>
  );
}
