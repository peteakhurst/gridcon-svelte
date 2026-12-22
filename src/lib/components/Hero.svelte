<script lang="ts">
  let paused = $state(false);
</script>

<section id="top" class="hero">
  <video
    src="/video/hero.mp4"
    poster="/video/hero-poster.jpg"
    autoplay
    muted
    loop
    playsinline
    bind:paused
  ></video>

  <div class="words">
    <span class="heading">Basements</span>
    <span class="heading">Slabs</span>
    <span class="heading">Formwork</span>
  </div>

  <p class="label scroll">Scroll ↓</p>

  <button class="label pause" onclick={() => (paused = !paused)}>
    {paused ? "Play" : "Pause"}
  </button>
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
    /* Grey and dimmed, so the orange words stand out over any footage */
    filter: grayscale(1) brightness(0.4);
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

  .pause {
    position: absolute;
    right: var(--gutter);
    bottom: 16px;
    min-height: var(--tap);
    padding-inline: 14px;
    border: 1px solid var(--white);
    background: transparent;
    color: var(--white);
    cursor: pointer;
  }

  @media (width <= 760px) {
    .hero {
      min-height: 70svh;
    }

    video {
      width: 100%;
    }
  }
</style>
