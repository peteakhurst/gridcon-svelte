<script lang="ts">
  import portrait from "#lib/assets/photos/director-griffen-richards.jpg";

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

  <img src={portrait} alt="Griffen Richards, director of Gridcon" loading="lazy" />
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

  img {
    width: 100%;
    height: 100%;
    min-height: 640px;
    object-fit: cover;
    background: var(--photo-bg);
  }
</style>
