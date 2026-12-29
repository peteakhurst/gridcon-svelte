<script lang="ts">
  import designConstruct from "#lib/assets/photos/service-design-construct.jpg?enhanced";
  import basements from "#lib/assets/photos/service-basements.jpg?enhanced";
  import slabs from "#lib/assets/photos/service-suspended-slabs.jpg?enhanced";
  import formwork from "#lib/assets/photos/service-formwork.jpg?enhanced";

  const services = [
    { name: "Design & Construct", src: designConstruct, alt: "Concrete structure under construction on a Gridcon site" },
    { name: "Basements", src: basements, alt: "Basement excavation with reinforced concrete walls" },
    { name: "Suspended Slabs", src: slabs, alt: "Reinforcement laid out for a suspended slab pour" },
    { name: "Formwork", src: formwork, alt: "Timber formwork set up ready for concrete" },
  ];
</script>

<section id="services" class="container">
  <div class="top">
    <p class="label" style="--square: var(--charcoal)"><span class="square"></span>Services</p>
    <a class="label" href="#contact">Start a project ↗</a>
  </div>

  <h2>
    Precision, durability and compliance on every pour. We're timely, easy to
    work with and accountable to our clients, our crews and our industry — from
    first set-out to final strip.
  </h2>

  <ul class="grid">
    {#each services as service}
      <li>
        <a href="#contact">
          <enhanced:img
            class="photo"
            src={service.src}
            alt={service.alt}
            sizes="(min-width: 1100px) 25vw, (min-width: 520px) 50vw, 100vw"
            loading="lazy"
          />
          <h3 class="tag">{service.name}</h3>
        </a>
      </li>
    {/each}
  </ul>
</section>

<style>
  section {
    display: flex;
    flex-direction: column;
    gap: var(--stack);
    padding-top: var(--section-top);
    padding-bottom: var(--section-bottom);
    border-top: 1px solid var(--charcoal);
  }

  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;

    & p {
      margin: 0;
    }
    & a {
      min-height: var(--tap);
      color: var(--charcoal);
    }
  }

  h2 {
    margin: 0;
    max-width: 1300px;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: var(--gap);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .grid a {
    position: relative;
    display: block;
    background: var(--photo-bg);
  }

  .photo {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 5;
    object-fit: cover;
  }

  .tag {
    position: absolute;
    top: 12px;
    left: 12px;
    margin: 0;
    padding: 2px 8px;
    background: var(--orange);
    color: var(--charcoal);
  }
</style>
