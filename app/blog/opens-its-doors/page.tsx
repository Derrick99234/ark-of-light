import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Ark of Light Food and Emergency Bank Opens Its Doors",
  description: "On December 10th, 2023, the Ark of Light Food and Emergency Bank held its grand opening, prepared to serve over 1,000 families in need.",
  alternates: { canonical: "/blog/opens-its-doors" },
  openGraph: { type: "article", siteName: "Ark of Light for All Nations", images: ["/images/opening-2.webp"], title: "Ark of Light Food and Emergency Bank Opens Its Doors", description: "On December 10th, 2023, the Ark of Light Food and Emergency Bank held its grand opening, prepared to serve over 1,000 families in need." },
};

export default function ArkOfLightFoodAndEmergencyBankOpensItsDoPage() {
  return (
    <>
      <div className="progress" id="progress"></div>
      <header className="phero"><Image src="/images/opening-2.webp" alt="" width={1400} height={934} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link></div>
        <h1 style={{ fontSize: "clamp(38px,5.4vw,78px)", maxWidth: "1000px", marginTop: "20px" }}><span className="line"><span>Ark of Light Food and Emergency Bank Opens Its Doors</span></span></h1>
        <div className="article-meta fade-in"><span>March 25, 2024</span><span>Ark Food Bank</span></div>
      </div></header>
      <section className="sec">
        <article className="wrap article">
          <p className="rv">On December 10th, 2023, the Ark of Light Food and Emergency Bank held its grand opening, marking a significant moment in the fight against hunger in Lagos and its environs.</p>
          <p className="rv">The pantry, brimming with essential goods, was prepared to serve over 1,000 families in need.</p>
          <p className="rv">More than just food, the food bank aimed to provide support to struggling families. The shelves were not only stocked with staples like rice, beans, Garri, cooking oil etc but also with toys, clothes, and other essentials, ensuring families could receive comprehensive support during challenging times.</p>
          <figure className="rv"><Image src="/images/opening-1.webp" alt="" width={1400} height={934} sizes="(max-width: 1000px) 100vw, 50vw" /></figure>
          <p className="rv">The convener, Dr Isaiah Macwealth, a lover of Jesus and people, an impeccable philanthropist. A man burning with passion for the less privileged, welcomed guests and other important dignitaries that graced the occasion.</p>
          <p className="rv">The initiative highlights the growing need for food assistance in the community and the dedication of the Organization in addressing this critical issue.</p>
          <p className="rv">The launch of the food bank signifies a crucial step towards ensuring that no family goes hungry and that everyone has access to the basic necessities they need to thrive.</p>
          <p className="rv">The smiles on the faces of the beneficiaries lifted our spirits as we watched them dance and sing.</p>
          <p className="rv">Families who woke up that morning not knowing how they would feed were comforted as they entered the food bank and their joy knew no bound.</p>
          <p className="rv">Special thanks to our dedicated Volunteers on whose shoulders Organization and coordination rested that day. They served with such humility and cheerfulness in their hearts.</p>
          <p className="rv">The fight against hunger is almost an endless one but we believe and are determined to play our part in eradicating hunger.</p>
          <div className="share"><span>Share</span><a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Fopens-its-doors" target="_blank" rel="noopener">Facebook</a><a href="https://wa.me/?text=Ark%20of%20Light%20Food%20and%20Emergency%20Bank%20Opens%20Its%20Doors%20https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Fopens-its-doors" target="_blank" rel="noopener">WhatsApp</a><a href="https://twitter.com/intent/tweet?text=Ark%20of%20Light%20Food%20and%20Emergency%20Bank%20Opens%20Its%20Doors%20https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Fopens-its-doors" target="_blank" rel="noopener">X</a></div>
        </article>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap"><div className="eyebrow rv">Next story</div>{" "}<Link className="post-feature rv" href="/blog/open-pantry-day-dec-2023" style={{ margin: "24px 0 0" }}><div className="ph"><Image src="/images/opening-4.webp" alt="" width={1400} height={934} sizes="(max-width: 1000px) 100vw, 50vw" /></div>{" "}<div className="b"><time>March 25, 2024</time><h2>Food bank Open pantry day</h2><p>On the 18th of December, 2023, The Ark of Light Food and Emergency Bank opened its pantry doors for a day of giving and festivities.</p></div></Link></div>
      </section>
    </>
  );
}
