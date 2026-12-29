<script lang="ts">
  // The video is decorative. It is already cropped, greyed and dimmed in the
  // file itself, so no CSS filter is needed. It only plays when the visitor
  // hasn't asked for reduced motion or reduced data; otherwise the poster shows.
  let video: HTMLVideoElement | undefined = $state();
  let paused = $state(true);

  $effect(() => {
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ?? false;

    const sync = () => {
      if (reduceMotion.matches || saveData) video?.pause();
      else video?.play().catch(() => {}); // autoplay can still be blocked; the button lets them start it
    };
    sync();
    reduceMotion.addEventListener("change", sync);
    return () => reduceMotion.removeEventListener("change", sync);
  });

  function toggle() {
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }
</script>

<section id="top" class="hero">
  <video
    bind:this={video}
    bind:paused
    src="/video/hero.mp4"
    poster="/video/hero-poster.jpg"
    width="960"
    height="640"
    muted
    loop
    playsinline
    preload="none"
    aria-hidden="true"
  ></video>

  <div class="words">
    <span class="heading">Basements</span>
    <span class="heading">Slabs</span>
    <span class="heading">Formwork</span>
  </div>

  <p class="label scroll" aria-hidden="true">Scroll ↓</p>

  <button
    class="label pause"
    type="button"
    onclick={toggle}
    aria-label={paused ? "Play background video" : "Pause background video"}
  >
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
    background: #1f1f1f;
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

    &:hover {
      background: var(--white);
      color: var(--charcoal);
    }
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
