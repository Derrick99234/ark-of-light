import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Blog",
  description: "News from the Ark Food Bank and the Ark of Light for All Nations.",
  alternates: { canonical: "/blog" },
};

export default function OurBlogPage() {
  return (
    <>
      <header className="phero phero-short"><Image src="/images/gal-9.webp" alt="" width={1280} height={796} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>Blog</span></div>
        <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>Welcome to</div>
        <h1><span className="line"><span>Our</span></span><span className="line"><span><em>Blog</em></span></span></h1>
      </div></header>
      <section className="sec">
        <div className="wrap"><Link className="post-feature rv" href="/blog/benin-outreach"><div className="ph"><Image src="/images/news-benin.webp" alt="" width={1000} height={562} sizes="(max-width: 1000px) 100vw, 50vw" /></div>{" "}<div className="b"><time>March 27, 2025</time><h2>The Ark Food Bank: Thousands Benefit From Feeding &amp; Medical Outreach in Benin City</h2><p>A large-scale feeding and medical outreach at the Sam Ogbemudia Stadium in Benin City provided relief to over two thousand families.</p><span className="link" style={{ color: "var(--gold-2)", alignSelf: "flex-start" }}>Read the story{" "}<span className="arrow">→</span></span></div></Link>{" "}<div className="post-grid" style={{ gridTemplateColumns: "repeat(2,1fr)" }}><Link className="post-card rv rv-d0" href="/blog/open-pantry-3000"><div className="ph"><Image src="/images/news-open-pantry-3000.webp" alt="" width={1000} height={621} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div>{" "}<div className="b"><time>March 7, 2025</time><h3>Ark Food Bank: Impacting 3,000 Families Through Its Open Pantry Day</h3><p>On Thursday, December 19, 2024, over 3,000 families gathered at the Ark food bank not just to receive food but to experience love and compassion.</p></div></Link><Link className="post-card rv rv-d1" href="/blog/relief-1500-families"><div className="ph"><Image src="/images/pantry-women.webp" alt="" width={1400} height={933} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div>{" "}<div className="b"><time>September 19, 2024</time><h3>Ark of Light Food and Emergency Bank brings relief to over 1,500 Families</h3><p>The Ark of Light Food and Emergency bank opened its doors to over 1,500 families seeking to benefit from its Open pantry day.</p></div></Link><Link className="post-card rv rv-d2" href="/blog/opens-its-doors"><div className="ph"><Image src="/images/opening-2.webp" alt="" width={1400} height={934} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div>{" "}<div className="b"><time>March 25, 2024</time><h3>Ark of Light Food and Emergency Bank Opens Its Doors</h3><p>On December 10th, 2023, the Ark of Light Food and Emergency Bank held its grand opening, prepared to serve over 1,000 families in need.</p></div></Link><Link className="post-card rv rv-d0" href="/blog/open-pantry-day-dec-2023"><div className="ph"><Image src="/images/opening-4.webp" alt="" width={1400} height={934} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div>{" "}<div className="b"><time>March 25, 2024</time><h3>Food bank Open pantry day</h3><p>On the 18th of December, 2023, The Ark of Light Food and Emergency Bank opened its pantry doors for a day of giving and festivities.</p></div></Link></div></div>
      </section>
    </>
  );
}
