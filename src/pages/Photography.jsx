import { Aperture, ArrowRight, Camera, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Photography() {
  return (
    <main className="page photography-page">
      <section className="photography-hero container">
        <div className="photography-hero-copy">
          <div className="eyebrow">
            OFF-DUTY PROJECT
          </div>

          <h1>
            Photography is where I
            <br />
            <span>slow down and look twice.</span>
          </h1>

          <p>
            When I'm away from networks and terminals, I enjoy
            photographing people, places and ordinary moments
            that deserve a little more attention.
          </p>

          <div className="photography-tags" aria-label="Photography interests">
            <span><Aperture size={15} /> Portrait</span>
            <span><MapPin size={15} /> Street</span>
            <span><Camera size={15} /> Everyday moments</span>
          </div>
        </div>

        <aside className="photography-featured" aria-label="Featured portrait">
          <div className="photography-featured-image">
            <img
              src="/images/gambar-selfie.jpeg"
              alt="A portrait photograph"
            />
            <span>01 / Portrait</span>
          </div>

          <div className="photography-featured-caption">
            <div>
              <strong>A moment, not a diagram</strong>
              <p>Shah Alam, Malaysia</p>
            </div>
            <Aperture size={22} />
          </div>
        </aside>
      </section>

      <section className="photography-journal container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              FIELD NOTES
            </div>

            <h2>
              What I'm usually looking for
            </h2>
          </div>

          <span className="photography-status">
            Gallery growing
          </span>
        </div>

        <div className="photography-notes">
          <article>
            <span>01</span>
            <h3>Natural light</h3>
            <p>
              Simple scenes and honest light before complicated
              equipment or elaborate setups.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Real people</h3>
            <p>
              Small gestures, familiar environments and portraits
              that feel comfortable rather than staged.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Quiet places</h3>
            <p>
              Architecture, streets and spaces that tell a story
              even when nobody is in the frame.
            </p>
          </article>
        </div>
      </section>

      <section className="container photography-cta">
        <div>
          <div className="eyebrow">
            PHOTOGRAPHY JOURNAL
          </div>
          <h2>More frames will live here.</h2>
        </div>

        <Link className="btn secondary" to="/about">
          Back to my story
          <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  )
}
