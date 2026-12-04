import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft-top">
          <h2>
            Ark of Light
            <br />
            <em>for All Nations</em>
          </h2>
          <a className="btn btn-gold" href="tel:+2347069980367">
            Get Appointment <span className="arrow">→</span>
          </a>
        </div>
        <div className="ft-cols">
          <div>
            <Image
              src="/ark-logo.png"
              alt="Ark of Light for All Nations"
              width={150}
              height={93}
              style={{ height: 56, width: "auto", marginBottom: 18 }}
            />
            <p style={{ maxWidth: 340, margin: 0 }}>The Global headquarters of Gospel Pillars Intl. Churches, Alausa Ikeja Lagos.</p>
          </div>
          <div>
            <h5>Explore</h5>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/prophet">Prophet Isaiah Macwealth</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/give">Give</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
          <div>
            <h5>Pillars</h5>
            <Link href="/sanctuary-of-refuge">Sanctuary of Refuge</Link>
            <Link href="/food-bank">Food Bank</Link>
            <Link href="/emergency-response">Emergency Response</Link>
            <Link href="/volunteer">Volunteer</Link>
          </div>
          <div>
            <h5>Follow</h5>
            <a href="https://www.facebook.com/share/17HHd3SoU3/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.instagram.com/gospelpillars" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.youtube.com/@gospelpillarsinternational" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a href="https://www.tiktok.com/@gospelpillarsintl" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>
        <div className="ft-bot">
          <span>© 2026 Ark of Light for All Nations</span>
          <span>11 Kudirat Abiola Way, Alausa, Ikeja, Lagos</span>
        </div>
      </div>
    </footer>
  );
}
