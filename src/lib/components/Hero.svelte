<section id="top" class="hero">
  <video
    src="/video/hero.mp4"
    poster="/video/hero-poster.jpg"
    autoplay
    muted
    loop
    playsinline
  ></video>

  <div class="words">
    <span class="heading">Basements</span>
    <span class="heading">Slabs</span>
    <span class="heading">Formwork</span>
  </div>

  <p class="label scroll">Scroll ↓</p>
</section>

<style>
  .hero {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 860px;
    padding: 40px var(--gutter);
    background: var(--charcoal);
  }

  video {
    width: min(72%, 1040px);
    aspect-ratio: 3 / 2;
    object-fit: cover;
  }

  /* The three words sit on top of the video, spread across the full width */
  .words {
    position: absolute;
    inset: 0 var(--gutter);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    pointer-events: none;
  }

  .words span {
    color: var(--orange);
    font-size: var(--text-hero);
    line-height: 0.9;
  }

  .scroll {
    position: absolute;
    bottom: 16px;
    left: 50%;
    translate: -50%;
    color: var(--white);
  }
</style>
