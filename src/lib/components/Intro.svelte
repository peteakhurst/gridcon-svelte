<section class="container">
  <h1 class="label"><span class="square"></span>Gridcon Concrete Structures, Melbourne</h1>

  <p class="heading statement">
    Gridcon is a Melbourne concrete structure contractor delivering high-end
    basements, slabs and formwork for residential and commercial builds.
    Transparent communication, clean sites and the same dedication to quality —
    whether it's a boutique home or a mid-scale commercial development.
  </p>

  <a class="label pill" href="#about">
    <span class="pill-text"><span class="square single"></span>About</span>
    <span aria-hidden="true">↗</span>
  </a>
</section>

<style>
  section {
    display: flex;
    flex-direction: column;
    gap: var(--stack);
    padding-top: var(--section-top);
    padding-bottom: var(--section-bottom);
  }

  /* The h1 keeps the small mono label look; the statement below is the big type */
  h1.label {
    font-family: var(--font-mono);
    font-size: var(--text-label);
    font-weight: 400;
    font-stretch: normal;
    letter-spacing: 0.04em;
    line-height: 1.5;
  }

  .statement {
    max-width: 1360px;
    font-size: var(--text-h1);
    line-height: 1.04;
  }

  .pill {
    justify-content: space-between;
    max-width: 366px;
    min-height: var(--tap);
    padding-inline: 12px;
    border: 1px solid var(--border);
    color: var(--charcoal);
  }

  .pill-text {
    display: flex;
    align-items: center;
    gap: 8px;
  }
</style>
