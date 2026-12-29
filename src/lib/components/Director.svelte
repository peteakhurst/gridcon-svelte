<script lang="ts">
  import portrait from "#lib/assets/photos/director-griffen-richards.jpg?enhanced";

  const quals = [
    "Diploma, Project Management",
    "Cert III Falsework & Carpentry",
    "Construction Mgmt, Swinburne",
  ];
</script>

<section id="about" class="container">
  <div class="text">
    <p class="label"><span class="square"></span>Director</p>

    <div class="bottom">
      <h2>
        Griffen Richards brings over two decades in construction and 11+ years
        leading a business — delivering high-quality concrete structures with an
        emphasis on clear communication, clean sites and the highest safety
        standards.
      </h2>

      <ul>
        {#each quals as qual}
          <li class="label pill">{qual}</li>
        {/each}
      </ul>
    </div>
  </div>

  <div class="portrait">
    <enhanced:img
      class="photo"
      src={portrait}
      alt="Griffen Richards, director of Gridcon"
      sizes="(min-width: 900px) 560px, 100vw"
      loading="lazy"
    />
  </div>
</section>

<style>
  section {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
    gap: var(--gap);
    padding-bottom: var(--section-bottom);
  }

  .text {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: var(--stack);
    min-height: 640px;
    padding: 16px;
    background: var(--panel);

    & > p {
      margin: 0;
    }
  }

  h2 {
    margin: 0 0 var(--stack);
    font-size: clamp(1.75rem, 2.6vw, 2.5rem);
    line-height: 1.1;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pill {
    max-width: 366px;
    min-height: var(--tap);
    padding-inline: 12px;
    border: 1px solid var(--border);
  }

  /* The photo has its circle cut into a #333333 square, so the panel uses the
     same charcoal and the circle sits on it seamlessly. */
  .portrait {
    display: grid;
    place-items: center;
    min-height: 640px;
    padding: var(--stack);
    background: var(--charcoal);
  }

  .photo {
    width: min(100%, 560px);
    height: auto;
    aspect-ratio: 1;
    object-fit: cover;
  }

  @media (width <= 760px) {
    .text,
    .portrait {
      min-height: auto;
    }
  }
</style>
