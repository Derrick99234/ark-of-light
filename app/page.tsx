import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Counter } from "@/app/components/counter";
import { Video } from "@/app/components/video";

export const metadata: Metadata = {
  title: { absolute: "Ark of Light for All Nations — Global Headquarters of Gospel Pillars Intl. Churches" },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <header className="hero">
        <div className="hero-media"><Image src="/images/building-aerial-golden.webp" alt="Aerial view of the Ark of Light for All Nations building, Alausa Ikeja, Lagos" width={2400} height={1687} sizes="100vw" preload /></div>
        <div className="wrap">
          <h1><span className="line"><span>Ark of Light</span></span><span className="line"><span><em>for All Nations</em></span></span></h1>
          <div className="hero-row fade-in">
            <div>
              <p>The Ark of Light for all Nations is the Global headquarters of Gospel Pillars Intl. Churches, located at Plot 11 Kudirat Abiola Way, Alausa Ikeja Lagos.</p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}><a className="btn btn-gold" href="#about">Learn More{" "}<span className="arrow">→</span></a>{" "}<Link className="btn btn-line" href="/contact">Plan to Visit</Link></div>
            </div>
            <div className="hero-facts">
              <div><b>10,000</b><small>Worshippers capacity</small></div>
              <div><b>9,000 m²</b><small>Of prime property</small></div>
              <div><b>2023</b><small>Launched 11 Nov</small></div>
            </div>
          </div>
        </div>
        <div className="scroll-cue"></div>
      </header>
      <section className="statement">
        <div className="wrap">
          <div className="eyebrow rv">#Arkoflightforallnations</div>
          <h2 id="statement" data-words=""><span className="w">We</span> <span className="w">are</span> <span className="w">dedicated</span> <span className="w">to</span> <span className="w">helping</span> <span className="w">and</span> <span className="w">impacting</span> <span className="w">humanity.</span></h2>
        </div>
      </section>
      <section className="about" id="about">
        <div className="wrap about-grid">
          <div className="about-media rv">
            <div className="arch">
              <Image src="/images/building-aerial.webp" alt="Aerial view of the Ark of Light for All Nations" width={1800} height={1265} sizes="(max-width: 1000px) 100vw, 50vw" data-parallax />
              </div>
            <div className="about-badge"><b>30+</b><small>Nations at G3 Intl. Conference</small></div>
          </div>
          <div><div className="eyebrow rv">About us</div>{" "}<h2 className="rv rv-d1">About Ark of Light For All Nations</h2>{" "}<p className="rv rv-d2">Ark of Light for all Nations is the global headquarters of the ministry of Prophet Isaiah Macwealth, launched on the 11th of November 2023 as a base for his global ministry operations, missions, and charity.</p>{" "}<p className="rv rv-d2">The multi-billion Naira facility has a combined capacity of 10,000 worshippers in its multi-roomed auditoriums, hosting thousands of worshippers weekly while housing a Food and Emergency Bank that serves various communities in Lagos and environs with free food, clothing, and emergency supplies.</p>{" "}<ul className="amen rv rv-d3">
            <li>Bible School</li>
            <li>Tuition Free Primary &amp; Secondary Schools</li>
            <li>Music Recording Studios</li>
            <li>Conference Rooms</li>
            <li>Prayer Mountain</li>
            <li>Lounges &amp; Lodges</li>
            <li>Multipurpose Event Halls</li>
            <li>Christian Bookshop</li>
          </ul>{" "}<Link className="btn btn-dark rv rv-d4" href="/about">Learn More{" "}<span className="arrow">→</span></Link></div>
        </div>
      </section>
      <section className="pillars" id="pillars">
        <div className="wrap">
          <div className="sec-head"><div>
            <div className="eyebrow rv">#Arkoflightforallnations</div>
            <h2 className="rv rv-d1">Our Services</h2>
          </div>{" "}<Link className="link rv" href="/services" style={{ color: "#fff" }}>View All{" "}<span className="arrow">→</span></Link></div>
          <div className="pillar-grid">
            <article className="pillar rv" tabIndex={0}><Image src="/images/worship-2.webp" alt="Worship service at the Ark of Light" width={1121} height={841} sizes="(max-width: 1000px) 100vw, 50vw" />{" "}<div className="pillar-body"><div className="num">01</div>{" "}<h3>Sanctuary of Refuge</h3>{" "}<p>To host vibrant worship every week, where people from all walks of life meet to fellowship with God&apos;s word in an atmosphere of joy and faith.</p>{" "}<Link className="link" href="/sanctuary-of-refuge">Learn More{" "}<span className="arrow">→</span></Link></div></article>
            <article className="pillar rv rv-d1" tabIndex={0}><Image src="/images/pantry-shelves.webp" alt="Stocked shelves at the Ark Food Bank" width={1400} height={869} sizes="(max-width: 1000px) 100vw, 50vw" />{" "}<div className="pillar-body"><div className="num">02</div>{" "}<h3>Food Bank Storage</h3>{" "}<p>To train, provide food and relief items to 20,000 less privileged families every year.</p>{" "}<Link className="link" href="/food-bank">Learn More{" "}<span className="arrow">→</span></Link></div></article>
            <article className="pillar rv rv-d2" tabIndex={0}><Image src="/images/emergency-medical.webp" alt="Medical outreach by the Emergency Response Centre" width={1400} height={931} sizes="(max-width: 1000px) 100vw, 50vw" />{" "}<div className="pillar-body"><div className="num">03</div>{" "}<h3>Emergency Response Centre</h3>{" "}<p>To provide immediate assistance and support in times of crisis, natural disasters, or humanitarian emergencies.</p>{" "}<Link className="link" href="/emergency-response">Learn More{" "}<span className="arrow">→</span></Link></div></article>
          </div>
        </div>
      </section>
      <section className="numbers">
        <div className="wrap">
          <div className="eyebrow rv" style={{ marginBottom: "22px" }}>We Are Transforming Communities Across the Globe</div>
          <div className="num-grid">
            <div className="rv"><Counter to={5000} /><b><sup>+</sup></b><small>Beneficiaries</small></div>
            <div className="rv rv-d1"><Counter to={1500} /><b><sup>+</sup></b><small>Volunteers</small></div>
            <div className="rv rv-d2"><Counter to={20} /><b><sup>+</sup></b><small>Successful Projects</small></div>
            <div className="rv rv-d3"><Counter to={25} /><small>Countries Covered</small></div>
          </div>
        </div>
      </section>
      <section className="facilities">
        <div className="wrap sec-head">
          <div>
            <div className="eyebrow rv">Facilities</div>
            <h2 className="rv rv-d1">An architectural landmark</h2>
            <p className="rv rv-d2" style={{ color: "var(--muted)", maxWidth: "560px", margin: "18px 0 0" }}>This architectural landmark which features iconic arches, 100% paved floors, and beautiful garden scenery — for a serene atmosphere of prayer, fellowship and worship.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "26px", alignItems: "flex-end" }}>
            <div className="fac-counts rv">
              <div><Counter to={20} /><small>Spiritual Spaces</small></div>
              <div><Counter to={12} /><small>Community &amp; Relaxation Areas</small></div>
              <div><Counter to={4} /><small>Other Areas</small></div>
            </div>
            <div className="track-ctrl"><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button></div>
          </div>
        </div>
        <div className="track" id="track">
          <figure className="fac">
            <div className="ph"><Image src="/images/worship-1.webp" alt="Main auditorium" width={1800} height={1013} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Multi-roomed Auditoriums</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/bible-class.webp" alt="Bible School classroom" width={1400} height={932} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Bible School</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/children-church.webp" alt="Children's church" width={1277} height={958} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Children Church</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/prayer-garden.webp" alt="Prayer garden" width={1400} height={758} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Prayer Garden</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/bookshop.webp" alt="Christian bookshop" width={1400} height={1050} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Christian Bookshop</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/guest-lounge.webp" alt="Guest lounge" width={1400} height={788} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Lounges &amp; Lodges</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/board-room.webp" alt="Board room" width={1400} height={838} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Conference Rooms</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/restaurant.webp" alt="Restaurant" width={1400} height={931} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Restaurant</h4>
          </figure>
          <figure className="fac">
            <div className="ph"><Image src="/images/minimart.webp" alt="Minimart" width={1400} height={1050} sizes="(max-width: 600px) 80vw, 440px" /></div>
            <h4>Minimart</h4>
          </figure>
        </div>
      </section>
      <section className="prophet">
        <div className="wrap pro-grid">
          <div className="pro-media rv">
            <div className="arch"><Image src="/images/prophet-official.webp" alt="Prophet Isaiah Macwealth" width={1400} height={1750} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
            <div className="pro-years"><Counter to={20} /><small>Years of Impactful Ministry</small></div>
          </div>
          <div><div className="eyebrow rv">About Prophet Isaiah Macwealth</div>{" "}<h2 className="rv rv-d1">Dr. Isaiah Macwealth</h2>{" "}<p className="rv rv-d2">Dr. Isaiah Macwealth, also known as Isaiah Wealth, is a lover of Jesus, a renowned author, philanthropist, and Senior Pastor of Gospel Pillars Intl. Churches worldwide. He is also the founder of the OneSound Revival Fellowship which runs a TV house, a Bible College, and Charity foundation.</p>{" "}<p className="pro-quote rv rv-d3">Called a prophet of God, his daily aim is to seek alignment with Heaven to deliver revelatory teachings, prophecies and exhortations right from the heart of the Father.</p>{" "}<Link className="btn btn-dark rv rv-d4" href="/prophet">View full profile{" "}<span className="arrow">→</span></Link></div>
        </div>
      </section>
      <section className="video">
        <div className="wrap">
          <Video youtubeId="XbDzuHtGlzE" title="Faith World TV at the G3 Summit" className="vid rv"><Image src="/images/worship-glory.webp" alt="Worship at the Ark of Light for All Nations" width={1400} height={934} sizes="(max-width: 1000px) 100vw, 50vw" />{" "}<div className="vid-play"><span>▶</span></div>{" "}<div className="vid-cap">
            <div className="eyebrow">Watch</div>
            <h3>Faith World TV Goes To Nigeria: An Unforgettable Encounter With Isaiah Macwealth For The G3 Summit</h3>
          </div></Video>
        </div>
      </section>
      <section className="wrap" id="food-bank">
        <div className="food" style={{ paddingInline: "clamp(24px,5vw,72px)" }}>
          <div className="food-grid">
            <div><Image src="/images/food-bank-logo.webp" alt="Ark Food Bank" width={1400} height={851} sizes="(max-width: 1000px) 100vw, 50vw" className="rv" style={{ width: "120px", marginBottom: "18px" }} />{" "}<div className="eyebrow rv">Ark Food Bank</div>{" "}<h2 className="rv rv-d1">We are on a mission to build a world-class food bank storage system</h2>{" "}<div className="mv">
              <div className="rv rv-d2">
                <h4>Mission</h4>
                <p>To train, provide food and relief items to 20,000 less privileged families every year.</p>
              </div>
              <div className="rv rv-d3">
                <h4>Vision</h4>
                <p>To lift less privileged Nigerians from poverty through training and Mentorship while providing food to alleviate hunger.</p>
              </div>
            </div>{" "}<Link className="btn btn-gold rv rv-d4" href="/food-bank">Visit the Food Bank{" "}<span className="arrow">→</span></Link></div>
            <div className="mosaic rv rv-d2">
              <div><Image src="/images/pantry-joy.webp" alt="A beneficiary celebrating at Open Pantry Day" width={1280} height={796} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
              <div><Image src="/images/pantry-smile.webp" alt="Beneficiary receiving items" width={1400} height={869} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
              <div><Image src="/images/pantry-packing.webp" alt="Food packs prepared for distribution" width={1280} height={796} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
              <div><Image src="/images/pantry-crowd.webp" alt="Families at the Open Pantry Day" width={1400} height={869} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
            </div>
          </div>
          <div className="news" id="news">
            <div className="sec-head" style={{ marginBottom: "34px" }}><div>
              <div className="eyebrow rv">Latest Projects</div>
              <h2 className="rv rv-d1" style={{ fontSize: "clamp(32px,3.4vw,48px)" }}>Our Blog</h2>
            </div>{" "}<Link className="link rv" href="/blog" style={{ color: "#fff" }}>All posts{" "}<span className="arrow">→</span></Link></div>
            <div className="news-grid"><Link className="card rv" href="/blog/benin-outreach"><div className="ph"><Image src="/images/news-benin.webp" alt="Feeding and medical outreach in Benin City" width={1000} height={562} sizes="(max-width: 1000px) 100vw, 50vw" /></div>{" "}<div className="card-b"><time>March 27, 2025</time><h4>The Ark Food Bank: Thousands Benefit From Feeding &amp; Medical Outreach in Benin City</h4><p>A large-scale feeding and medical outreach at the Sam Ogbemudia Stadium in Benin City provided relief to over two thousand families.</p></div></Link>{" "}<Link className="card rv rv-d1" href="/blog/open-pantry-3000"><div className="ph"><Image src="/images/news-open-pantry-3000.webp" alt="Open Pantry Day" width={1000} height={621} sizes="(max-width: 1000px) 100vw, 50vw" /></div>{" "}<div className="card-b"><time>March 7, 2025</time><h4>Ark Food Bank: Impacting 3,000 Families Through Its Open Pantry Day</h4><p>Since its inception in 2023, the Ark of Light Food and Emergency Bank has been a haven of hope for less privileged families in Lagos and its environs.</p></div></Link>{" "}<Link className="card rv rv-d2" href="/blog/relief-1500-families"><div className="ph"><Image src="/images/pantry-women.webp" alt="Beneficiaries at the September 2024 Open Pantry Day" width={1400} height={933} sizes="(max-width: 1000px) 100vw, 50vw" /></div>{" "}<div className="card-b"><time>September 19, 2024</time><h4>Ark of Light Food and Emergency Bank brings relief to over 1,500 Families</h4><p>The Ark of Light Food and Emergency bank opened its doors to over 1,500 families seeking to benefit from its Open pantry day.</p></div></Link></div>
          </div>
        </div>
      </section>
      <section className="tiwi">
        <div className="wrap">
          <div className="eyebrow rv">The Isaiah Wealth Initiative</div>
          <p className="lead rv rv-d1">Ark food bank lagos is operated by OneSound Charity, an arm of The Isaiah Wealth Initiative (TIWI), which also operates through other arms to provide humanitarian interventions.</p>
        </div>
        <div className="marquee">
          <div className="marquee-in"><span>Barnabas</span><span>Five Loaves</span><span>City Inner Missions</span><span>Father&apos;s Orphanage</span><span>Healing Care</span><span>Paul &amp; Silas Foundation</span><span>Trusted Friends</span><span>Love Makeover</span><span>Lifted</span><span>The Empowerment Network</span><span>Pact for Israel</span><span>Elders Support Programme</span><span>First World Africa</span><span>Joint Church Action</span><span>Youth Empowerment</span><span aria-hidden="true" style={{ display: "contents" }}><span>Barnabas</span><span>Five Loaves</span><span>City Inner Missions</span><span>Father&apos;s Orphanage</span><span>Healing Care</span><span>Paul &amp; Silas Foundation</span><span>Trusted Friends</span><span>Love Makeover</span><span>Lifted</span><span>The Empowerment Network</span><span>Pact for Israel</span><span>Elders Support Programme</span><span>First World Africa</span><span>Joint Church Action</span><span>Youth Empowerment</span></span></div>
        </div>
      </section>
      <section className="practices">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow rv">We Follow Best Practices</div>
            </div>
          </div>
          <div className="prac-grid">
            <div className="prac rv"><span>01</span><h4>Improve Health and Well-being</h4></div>
            <div className="prac rv rv-d1"><span>02</span><h4>Encourage Economic Empowerment</h4></div>
            <div className="prac rv rv-d2"><span>03</span><h4>Build Community and Collaboration</h4></div>
            <div className="prac rv rv-d3"><span>04</span><h4>Promote Sustainable Living</h4></div>
          </div>
        </div>
      </section>
      <section className="wrap" id="volunteer">
        <div className="vol rv"><Image src="/images/volunteers-packing.webp" alt="Ark Food Bank volunteers packing food with a beneficiary at an Open Pantry Day" width={1280} height={796} sizes="(max-width: 1240px) 100vw, 1184px" />{" "}<div className="eyebrow">Ark Of Light Food Bank</div>{" "}<h2>Become a Volunteer</h2>{" "}<p>Send us a message</p>{" "}<Link className="btn btn-gold" href="/volunteer">Contact us{" "}<span className="arrow">→</span></Link></div>
      </section>
      <section className="fc" id="contact">
        <div className="wrap fc-grid">
          <div>
            <div className="eyebrow rv">FAQ</div>
            <h2 className="rv rv-d1">Frequently Asked Questions</h2>
            <details className="rv rv-d2" open>
              <summary>Where is Ark Of Light For all Nations Located?<i>+</i></summary>
              <p>Ark Of Light For all Nation is located at 11C Kudirat, Abiola way Alausa, Ikeja, Lagos.</p>
            </details>
            <details className="rv rv-d2">
              <summary>Who is the founder of Ark of Light For All Nations?<i>+</i></summary>
              <p>Dr. Isaiah Macwealth</p>
            </details>
            <details className="rv rv-d3">
              <summary>How do I participate in projects?<i>+</i></summary>
              <p>You can sign up as a volunteer.</p>
            </details>
            <details className="rv rv-d3">
              <summary>How to become a beneficiary?<i>+</i></summary>
              <p>Call us: +234 803 741 9228 · Email: info@arkoflightforallnations.com</p>
            </details>
          </div>
          <div className="contact-card rv rv-d2">
            <div className="eyebrow">Contact Details</div>
            <h2 style={{ marginBottom: "28px" }}>We are ready to hear from you</h2>
            <dl>
              <div>
                <dt>Head Office</dt>
                <dd>Ark of Light for All Nations<br />11 Kudirat Abiola Way, Alausa, Ikeja, Lagos, Nigeria</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href="tel:+2347069980367">+234 706 998 0367</a>{" "}·{" "}<a href="tel:+2348090111194">+234 809 011 1194</a></dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd><a href="mailto:info@arkoflightforallnations.com">info@arkoflightforallnations.com</a><br /><a href="mailto:office@arkoflightforallnations.com">office@arkoflightforallnations.com</a></dd>
              </div>
              <div>
                <dt>Opening Hours</dt>
                <dd>Mon – Fri: 9am – 4pm</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
