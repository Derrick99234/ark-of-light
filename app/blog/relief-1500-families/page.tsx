import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Ark of Light Food and Emergency Bank brings relief to over 1,500 Families",
  description: "The Ark of Light Food and Emergency bank opened its doors to over 1,500 families seeking to benefit from its Open pantry day.",
  alternates: { canonical: "/blog/relief-1500-families" },
  openGraph: { type: "article", siteName: "Ark of Light for All Nations", images: ["/images/pantry-women.webp"], title: "Ark of Light Food and Emergency Bank brings relief to over 1,500 Families", description: "The Ark of Light Food and Emergency bank opened its doors to over 1,500 families seeking to benefit from its Open pantry day." },
};

export default function ArkOfLightFoodAndEmergencyBankBringsReliPage() {
  return (
    <>
      <div className="progress" id="progress"></div>
      <header className="phero"><Image src="/images/pantry-women.webp" alt="" width={1400} height={933} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link></div>
        <h1 style={{ fontSize: "clamp(38px,5.4vw,78px)", maxWidth: "1000px", marginTop: "20px" }}><span className="line"><span>Ark of Light Food and Emergency Bank brings relief to over 1,500 Families</span></span></h1>
        <div className="article-meta fade-in"><span>September 19, 2024</span><span>Ark Food Bank</span></div>
      </div></header>
      <section className="sec">
        <article className="wrap article">
          <p className="rv">On the 19th September 2024, the Ark of Light Food and Emergency bank located at 11 Kudirat Abiola way, Alausa, Ikeja, Lagos opened its doors to over 1,500 families seeking to benefit from its Open pantry day.</p>
          <p className="rv">Since its inception in 2023, the Ark of Light Food and Emergency Bank has been a haven of hope for less privileged families in Lagos and its environs.</p>
          <p className="rv">In the wake of inflation and food scarcity in Nigeria, most families have been plunged into severe hunger and starvation. The September 2024 Open Pantry Day couldn’t have come at a better time as over 1500 families benefited from the bank’s generosity.</p>
          <figure className="rv"><Image src="/images/pantry-family.webp" alt="" width={1400} height={931} sizes="(max-width: 1000px) 100vw, 50vw" /></figure>
          <p className="rv">The food bank provided essential items such as rice, beans, pasta, noodles, vegetable oil, palm oil, yam, semovita, clothes, shoes, toys for children, and financial assistance. Beneficiaries also enjoyed cooked food, water, and soft drinks on-site, accompanied by uplifting music. The atmosphere was filled with joy and laughter as each family made their way to the Pantry filled with food items and other necessities.</p>
          <p className="rv">The founder, Prophet Macwealth has been relentless in the fight against poverty and hunger. In the midst of food cost hike, he couldn’t think of a better time to help the poor in the society.</p>
          <p className="rv">The fight against poverty and hunger is a fight for all, and like Prophet Isaiah Macwealth a renowned philanthropist, we all can learn the importance of showing compassion and care to those who are in dire need.</p>
          <p className="rv">Making an impact where it truly matters is the true essence of life. The Ark of Light food and the Emergency bank keep transforming lives with each Open pantry.</p>
          <div className="share"><span>Share</span><a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Frelief-1500-families" target="_blank" rel="noopener">Facebook</a><a href="https://wa.me/?text=Ark%20of%20Light%20Food%20and%20Emergency%20Bank%20brings%20relief%20to%20over%201%2C500%20Families%20https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Frelief-1500-families" target="_blank" rel="noopener">WhatsApp</a><a href="https://twitter.com/intent/tweet?text=Ark%20of%20Light%20Food%20and%20Emergency%20Bank%20brings%20relief%20to%20over%201%2C500%20Families%20https%3A%2F%2Farkoflightforallnations.com%2Fblog%2Frelief-1500-families" target="_blank" rel="noopener">X</a></div>
        </article>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap"><div className="eyebrow rv">Next story</div>{" "}<Link className="post-feature rv" href="/blog/opens-its-doors" style={{ margin: "24px 0 0" }}><div className="ph"><Image src="/images/opening-2.webp" alt="" width={1400} height={934} sizes="(max-width: 1000px) 100vw, 50vw" /></div>{" "}<div className="b"><time>March 25, 2024</time><h2>Ark of Light Food and Emergency Bank Opens Its Doors</h2><p>On December 10th, 2023, the Ark of Light Food and Emergency Bank held its grand opening, prepared to serve over 1,000 families in need.</p></div></Link></div>
      </section>
    </>
  );
}
