import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "The Ark Food Bank: Thousands Benefit From Feeding & Medical Outreach in Benin City",
  description: "A large-scale feeding and medical outreach at the Sam Ogbemudia Stadium in Benin City provided relief to over two thousand families.",
  alternates: { canonical: "/blog/benin-outreach" },
  openGraph: { type: "article", siteName: "Ark of Light for All Nations", images: ["/images/news-benin.webp"], title: "The Ark Food Bank: Thousands Benefit From Feeding & Medical Outreach in Benin City", description: "A large-scale feeding and medical outreach at the Sam Ogbemudia Stadium in Benin City provided relief to over two thousand families." },
};

export default function TheArkFoodBankThousandsBenefitFromFeedinPage() {
  return (
    <>
      <div className="progress" id="progress"></div>
      <header className="phero"><Image src="/images/news-benin.webp" alt="" width={1000} height={562} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link></div>
        <h1 style={{ fontSize: "clamp(38px,5.4vw,78px)", maxWidth: "1000px", marginTop: "20px" }}><span className="line"><span>The Ark Food Bank: Thousands Benefit From Feeding &amp; Medical Outreach in Benin City</span></span></h1>
        <div className="article-meta fade-in"><span>March 27, 2025</span><span>Ark Food Bank</span></div>
      </div></header>
      <section className="sec">
        <article className="wrap article">
          <p className="rv">The Ark Food Bank is dedicated to transforming lives by reaching out to the most vulnerable in society. On Wednesday, November 27, 2024, a large-scale feeding and medical outreach was organized at the Sam Ogbemudia Stadium in Benin City. This huge event, which provided relief to over two thousand families, was a demonstration of God’s love in action.</p>
          <p className="rv">The charity event, a vital part of Prophet Isaiah Macwealth’s ministry, showcased a deep commitment to uplifting communities. Essential supplies, including rice, beans, yams, bottles of vegetable oil, salt, spaghetti, and noodles, were generously distributed to ensure families had enough to eat. In addition to food distribution, a free medical outreach was conducted where beneficiaries received health check-ups, treatment, and much-needed medicated glasses. The atmosphere was filled with gratitude and joy as many, overwhelmed with emotion, sang songs of praise to God for His provision through the Prophet and his partners.</p>
          <figure className="rv"><Image src="/images/emergency-medical.webp" alt="" width={1400} height={931} sizes="(max-width: 1000px) 100vw, 50vw" /></figure>
          <p className="rv">Prophet Isaiah Macwealth’s dedication to poverty alleviation extends beyond Lagos, where the Ark Food Bank is based. With over 20 years of relentless humanitarian service, he has pioneered numerous charity projects that continue to transform lives in Nigeria and beyond. His vision goes beyond temporary relief—he seeks to create lasting change by developing sustainable support systems for the vulnerable in society.</p>
          <p className="rv">Through this ministry, the message is clear: God’s love is not just preached but actively demonstrated. The Ark Food Bank is a testament to faith in action, touching lives across all ages and backgrounds. You too, can be part of this movement. Join Prophet Isaiah Macwealth in making a difference—because together, we can bring light, love, and hope to those who need it most.</p>
          <p className="rv">Get Involved TODAY! To learn more about upcoming charity events or Partnership with The Ark Food Bank please call +2347070155993.</p>
          <p className="rv">You can also get a sneak peek of the charity event held in Benin City.{" "}<a href="https://www.instagram.com/reel/DFxFyOzMsK_/" target="_blank" rel="noopener" style={{ borderBottom: "1px solid var(--gold)" }}>Click here</a>{" "}to watch a short clip on our Instagram channel.</p>
          <div className="share"><span>Share</span><a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Fbenin-outreach" target="_blank" rel="noopener">Facebook</a><a href="https://wa.me/?text=The%20Ark%20Food%20Bank%3A%20Thousands%20Benefit%20From%20Feeding%20%26%20Medical%20Outreach%20in%20Benin%20City%20https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Fbenin-outreach" target="_blank" rel="noopener">WhatsApp</a><a href="https://twitter.com/intent/tweet?text=The%20Ark%20Food%20Bank%3A%20Thousands%20Benefit%20From%20Feeding%20%26%20Medical%20Outreach%20in%20Benin%20City%20https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Fbenin-outreach" target="_blank" rel="noopener">X</a></div>
        </article>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap"><div className="eyebrow rv">Next story</div>{" "}<Link className="post-feature rv" href="/blog/open-pantry-3000" style={{ margin: "24px 0 0" }}><div className="ph"><Image src="/images/news-open-pantry-3000.webp" alt="" width={1000} height={621} sizes="(max-width: 1000px) 100vw, 50vw" /></div>{" "}<div className="b"><time>March 7, 2025</time><h2>Ark Food Bank: Impacting 3,000 Families Through Its Open Pantry Day</h2><p>On Thursday, December 19, 2024, over 3,000 families gathered at the Ark food bank not just to receive food but to experience love and compassion.</p></div></Link></div>
      </section>
    </>
  );
}
