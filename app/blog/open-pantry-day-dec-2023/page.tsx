import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Food bank Open pantry day",
  description: "On the 18th of December, 2023, The Ark of Light Food and Emergency Bank opened its pantry doors for a day of giving and festivities.",
  alternates: { canonical: "/blog/open-pantry-day-dec-2023" },
  openGraph: { type: "article", siteName: "Ark of Light for All Nations", images: ["/images/opening-4.webp"], title: "Food bank Open pantry day", description: "On the 18th of December, 2023, The Ark of Light Food and Emergency Bank opened its pantry doors for a day of giving and festivities." },
};

export default function FoodBankOpenPantryDayPage() {
  return (
    <>
      <div className="progress" id="progress"></div>
      <header className="phero"><Image src="/images/opening-4.webp" alt="" width={1400} height={934} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link></div>
        <h1 style={{ fontSize: "clamp(38px,5.4vw,78px)", maxWidth: "1000px", marginTop: "20px" }}><span className="line"><span>Food bank Open pantry day</span></span></h1>
        <div className="article-meta fade-in"><span>March 25, 2024</span><span>Ark Food Bank</span></div>
      </div></header>
      <section className="sec">
        <article className="wrap article">
          <p className="rv">On the 18th of December, 2023, The Ark of Light Food and Emergency Bank opened its pantry doors for a day of giving and festivities at 11c Kudirat Abiola Way, Alausa Ikeja, Lagos.</p>
          <p className="rv">The event successfully provided over 1,000 less privileged families with essential items such as staple food, clothes, toys, and other necessities.</p>
          <p className="rv">The day was not just about receiving aid; the Food bank created a welcoming atmosphere filled with vibrant music to uplift spirits. Delicious cooked food and drinks were also available, bringing nourishment and smiles to the attendees.</p>
          <figure className="rv"><Image src="/images/opening-3.webp" alt="" width={1400} height={934} sizes="(max-width: 1000px) 100vw, 50vw" /></figure>
          <p className="rv">This incredible act of kindness and generosity is attributed to the founder, Dr. Isaiah Macwealth. His unwavering passion for supporting the less privileged in Nigeria shines brightly through this initiative. The outpouring of support on this memorable day underscores the importance of community and the transformative power of compassion.</p>
          <p className="rv">Less privileged families were given enough food items to last a whole month. They were so grateful and voiced their appreciation and joy through singing and dancing.</p>
          <p className="rv">We were so inspired by the impact made on these families and are resolved to ensure that we keep putting smiles on faces of those in need in our communities.</p>
          <p className="rv">Special thanks to our Volunteers for their service and incredible donors for their financial support. Nothing we do is possible without your support and Collaboration.</p>
          <p className="rv">You too can join in the fight against hunger by lending a helping hand either by Volunteering or donating to feed those who are hungry among us.</p>
          <p className="rv">It’s a fight that requires Collaborative effort. Together we can change our world, one family at a time.</p>
          <div className="share"><span>Share</span><a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Fopen-pantry-day-dec-2023" target="_blank" rel="noopener">Facebook</a><a href="https://wa.me/?text=Food%20bank%20Open%20pantry%20day%20https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Fopen-pantry-day-dec-2023" target="_blank" rel="noopener">WhatsApp</a><a href="https://twitter.com/intent/tweet?text=Food%20bank%20Open%20pantry%20day%20https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Fopen-pantry-day-dec-2023" target="_blank" rel="noopener">X</a></div>
        </article>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap"><div className="eyebrow rv">Next story</div>{" "}<Link className="post-feature rv" href="/blog/benin-outreach" style={{ margin: "24px 0 0" }}><div className="ph"><Image src="/images/news-benin.webp" alt="" width={1000} height={562} sizes="(max-width: 1000px) 100vw, 50vw" /></div>{" "}<div className="b"><time>March 27, 2025</time><h2>The Ark Food Bank: Thousands Benefit From Feeding &amp; Medical Outreach in Benin City</h2><p>A large-scale feeding and medical outreach at the Sam Ogbemudia Stadium in Benin City provided relief to over two thousand families.</p></div></Link></div>
      </section>
    </>
  );
}
