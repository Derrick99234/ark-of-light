import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CopyButton } from "@/app/components/copy-button";

export const metadata: Metadata = {
  title: "Give",
  description: "Give to Gospel Pillars Int'l and the Ark of Light for All Nations.",
  alternates: { canonical: "/give" },
};

export default function GivePage() {
  return (
    <>
      <header className="phero phero-short"><Image src="/images/worship-4.webp" alt="" width={1266} height={949} sizes="100vw" preload />{" "}<div className="wrap">
        <div className="crumbs fade-in"><Link href="/">Home</Link><span>/</span><span>Give</span></div>
        <div className="eyebrow fade-in" style={{ marginTop: "18px" }}>Give</div>
        <h1><span className="line"><span>Take Advantage Of Our</span></span><span className="line"><span><em>Easy Payment System</em></span></span></h1>
      </div></header>
      <section className="sec">
        <div className="wrap">
          <div className="cta-band rv" style={{ marginBottom: "80px" }}><div>
            <div className="eyebrow">Give online</div>
            <h2>Sow Now</h2>
          </div>{" "}<a className="btn btn-gold" href="https://flutterwave.com/pay/arkoflightcentralaccount" target="_blank" rel="noopener">SOW Now{" "}<span className="arrow">→</span></a></div>
          <div className="sec-head">
            <div>
              <div className="eyebrow rv">Bank Transfer</div>
              <h2 className="rv rv-d1">Account Details</h2>
            </div>
          </div>
          <div className="acct-grid">
            <article className="acct rv rv-d0">
              <h3>Offering</h3>
              <div className="acct-line"><p>Gospel Pillars Int&apos;l Church Lag HQ</p><div className="no"><b>1015224331</b><CopyButton text="1015224331" /></div><small>Zenith Bank</small></div>
            </article>
            <article className="acct rv rv-d1">
              <h3>Tithes</h3>
              <div className="acct-line"><p>Gospel Pillars Ministry Lagos</p><div className="no"><b>1012870407</b><CopyButton text="1012870407" /></div><small>Zenith Bank</small></div>
            </article>
            <article className="acct rv rv-d2">
              <h3>Special Seed</h3>
              <div className="acct-line"><p>Isaiah Wealth Ministry Seed</p><div className="no"><b>1221623104</b><CopyButton text="1221623104" /></div><small>Zenith Bank</small></div>
            </article>
            <article className="acct rv rv-d0">
              <h3>Partnership Account Details</h3>
              <div className="acct-line"><p>Gospel Pillars Ministry Hip</p><div className="no"><b>1012861782</b><CopyButton text="1012861782" /></div><small>Zenith Bank</small></div>
              <div className="acct-line"><p>OneSound Revival F. Partnership</p><div className="no"><b>1228564552</b><CopyButton text="1228564552" /></div><small>Zenith Bank</small></div>
            </article>
            <article className="acct rv rv-d1">
              <h3>Program and Crusade Account Details</h3>
              <div className="acct-line"><p>Isaiah Wealth Ministry Program</p><div className="no"><b>1015613322</b><CopyButton text="1015613322" /></div><small>Zenith Bank</small></div>
              <div className="acct-line"><p>Isaiah Wealth Ministry Crusade</p><div className="no"><b>2023803602</b><CopyButton text="2023803602" /></div><small>Zenith Bank</small></div>
            </article>
            <article className="acct rv rv-d2">
              <h3>Thanksgiving Account Details</h3>
              <div className="acct-line"><p>Gospel Pillars Int&apos;l Operations</p><div className="no"><b>1015307166</b><CopyButton text="1015307166" /></div><small>Zenith Bank</small></div>
              <div className="acct-line"><p>Isaiah Wealth Ministry</p><div className="no"><b>0210031772</b><CopyButton text="0210031772" /></div><small>Guaranty Trust Bank</small></div>
            </article>
            <article className="acct rv rv-d0">
              <h3>Ark Project Account Details</h3>
              <div className="acct-line">
                <p>The Isaiah Wealth Initiative</p>
                <div className="no"><b>1013167948</b><CopyButton text="1013167948" /></div>
              </div>
              <div className="acct-line"><p>The Isaiah Wealth Initiative Children</p><div className="no"><b>1222815087</b><CopyButton text="1222815087" /></div><small>Zenith Bank</small></div>
              <div className="acct-line"><p>The Isaiah Wealth Initiative Hospital and Prison</p><div className="no"><b>2023803602</b><CopyButton text="2023803602" /></div><small>Zenith Bank</small></div>
            </article>
          </div>
        </div>
      </section>
      <section className="sec sec-ivory">
        <div className="wrap split">
          <div>
            <div className="eyebrow rv">Partnership</div>
            <h2 className="h2 rv rv-d1">Onesound Higher Impact Partnership</h2>
            <p className="rv rv-d2" style={{ color: "var(--muted)", fontSize: "19px" }}>Onesound Higher Impact Partnership (OHIP) is a financial commitment towards the spread of the gospel of Jesus Christ all around the world. HIP gives you a unique opportunity to touch lives on a global scale right from the comfort of your home.</p>
          </div>
          <div className="split-media rv">
            <div className="arch"><Image src="/images/worship-5.webp" alt="Worship at the Ark of Light" width={1371} height={1028} sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
