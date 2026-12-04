import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Counter } from "@/app/components/counter";

export const metadata: Metadata = {
  title: "Prophet Isaiah Macwealth",
  description: "Dr. Isaiah Macwealth, also known as Isaiah Wealth, is a lover of Jesus, a renowned author, philanthropist, and Senior Pastor of Gospel Pillars Intl. Churches worldwide.",
  alternates: { canonical: "/prophet" },
};

export default function ProphetIsaiahMacwealthPage() {
  return (
    <>
      <header className="phero phero-plain" style={{ minHeight: "100svh", alignItems: "center" }}>
        <div className="wrap split" style={{ paddingTop: "120px", paddingBottom: "70px" }}>
          <div>
            <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>Prophet Isaiah Macwealth</span></div>
            <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>About Prophet Isaiah Macwealth</div>
            <h1><span className="line"><span>Dr. Isaiah</span></span><span className="line"><span><em>Macwealth</em></span></span></h1>
            <p className="fade-in">Dr. Isaiah Macwealth, also known as Isaiah Wealth, is a lover of Jesus, a renowned author, philanthropist, and Senior Pastor of Gospel Pillars Intl. Churches worldwide.</p>
          </div>
          <div className="split-media fade-in">
            <div className="arch"><Image src="/images/prophet-official.webp" alt="Prophet Isaiah Macwealth" width={1400} height={1750} sizes="100vw" preload style={{ objectPosition: "top" }} /></div>
            <div className="pro-years"><Counter to={20} /><small>Years of Impactful Ministry</small></div>
          </div>
        </div>
      </header>
      <section className="sec">
        <div className="wrap split top">
          <div className="sticky">
            <div className="eyebrow rv">Revelation 10:11</div>
            <p className="pro-quote rv rv-d1" style={{ fontSize: "clamp(26px,2.6vw,36px)" }}>Called a prophet of God, his daily aim is to seek alignment with Heaven to deliver revelatory teachings, prophecies and exhortations right from the heart of the Father to people, nations, tongues, and kings.</p>
          </div>
          <div className="prose prose-lg">
            <p className="rv">He is also the founder of the OneSound Revival Fellowship which runs a TV house, a Bible College, and Charity foundation.</p>
            <p className="rv">At the heart of His ministry is a deep pursuit of God and an unwavering commitment to the advancement of His Kingdom. His life is marked by devotion to prayer, the study of the Word, and a continual seeking of the Lord for divine revelation and direction. Through his teachings, prophetic ministry, and numerous books, he has unveiled deep mysteries of the Kingdom, bringing profound spiritual truths into clear understanding. His message consistently calls believers beyond the surface into deeper intimacy with God, greater spiritual understanding, and a life wholly yielded to the purposes of the Kingdom.</p>
          </div>
        </div>
      </section>
      <section className="sec sec-dark">
        <div className="wrap">
          <div className="words"><span className="rv">Power</span><span className="rv rv-d1">Anointing</span><span className="rv rv-d2">Revival</span><span className="rv rv-d3">Impact</span></div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="eyebrow rv" style={{ marginBottom: "40px" }}>Milestones</div>
          <div className="feat-grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            <article className="feat rv"><span className="n">2023</span><h3>Ark of Light for all Nations</h3><p>On November 11th, 2023, Dr. Macwealth launched his international ministry headquarters, the Ark of Light for all Nations, which has become a Gospel hotspot and an acclaimed mega church in Ikeja area of Lagos, hosting thousands of worshippers weekly and housing a Food and Emergency Bank, known as the Ark Food Bank, a food sanctuary and an emergency response centre in Lagos providing communities across West and Southern Africa with free food, clothing, and emergency supplies.</p></article>
            <article className="feat rv rv-d1"><span className="n">2026</span><h3>8 new churches in a single day</h3><p>In March 2026, in a bold and strategic move to make church more accessible to a wider audience, Prophet Macwealth launched 8 new churches in a single day—including The Hebron, Gospel Pillars Church Lekki, which now serves as the church&apos;s headquarters in Lagos. Since its inauguration, The Hebron has quickly become renowned for its vibrant worship, dynamic atmosphere of prayer, and a thriving community of faith across the island axis of Lagos.</p></article>
            <article className="feat rv rv-d2"><span className="n">RUM</span><h3>Revival UK Mission</h3><p>Dr. Macwealth is also passionate to see revival in the United Kingdom as revealed to him by the Lord, for which he works tirelessly and for which he founded the Revival UK Mission (RUM), which is active in missionary training programs and church planting all over the UK and Europe.</p></article>
          </div>
        </div>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap split">
          <div className="split-media rv">
            <div className="arch"><Image src="/images/prophet-portrait.webp" alt="Prophet Isaiah Macwealth" width={1400} height={2100} sizes="(max-width: 1000px) 100vw, 50vw" style={{ objectPosition: "top" }} /></div>
          </div>
          <div className="prose prose-lg"><div className="eyebrow rv">Matthew 24:14</div>{" "}<h2 className="h2 rv rv-d1">Churches in{" "}<em>5 continents</em></h2>{" "}<p className="rv rv-d2">His mission also plants churches in 5 continents of the world in anticipation of Christ&apos;s second coming, according to Matt 24:14 which serves as the foundation of his efforts. The Prophet lives in Lagos Nigeria with his wife and his sons.</p>{" "}<a className="btn btn-dark rv rv-d3" href="https://isaiahwealthestore.org/" target="_blank" rel="noopener">Books Store{" "}<span className="arrow">→</span></a></div>
        </div>
      </section>
    </>
  );
}
