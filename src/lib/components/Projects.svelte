<script lang="ts">
  // Placeholder photos from Unsplash (concept build): swap for Gridcon's own project photos.
  import elsternwick from "#lib/assets/photos/project-elsternwick.jpg?enhanced";
  import caulfield from "#lib/assets/photos/project-caulfield.jpg?enhanced";
  import prahran from "#lib/assets/photos/project-prahran.jpg?enhanced";

  const projects = [
    {
      name: "Elsternwick",
      src: elsternwick,
      alt: "Workers levelling concrete on an upper floor of an apartment building",
      meta: "Apartments · 5 levels · VIC",
      stat: "4,500m²",
      statLabel: "Floor space across five levels of structure",
      story:
        "Home to 22 contemporary residences. Gridcon is building all foundations, slabs on ground, suspended slabs, stairs and in-situ columns.",
    },
    {
      name: "Caulfield",
      src: caulfield,
      alt: "Construction workers finishing a concrete floor",
      meta: "Apartments · D&C basement · VIC",
      stat: "26",
      statLabel: "Apartments over a design & construct basement",
      story:
        "A three-storey apartment building with a design and construct basement carpark holding 22 resident spaces.",
    },
    {
      name: "Prahran",
      src: prahran,
      alt: "Multi-level concrete frame under construction",
      meta: "Residential · Penthouse · VIC",
      stat: "3+1",
      statLabel: "Residences topped by a two-level penthouse",
      story:
        "Three expansive residences under a two-level penthouse. Our scope runs from the basement foundations through every suspended slab.",
    },
  ];

  let active = $state(0);
  let tabs: HTMLButtonElement[] = [];
  let project = $derived(projects[active]);

  // WAI-ARIA tabs pattern: arrow keys move between tabs, Home/End jump to the ends
  function onKeydown(event: KeyboardEvent) {
    const keys: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    };
    let next: number;
    if (event.key in keys) next = (active + keys[event.key] + projects.length) % projects.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = projects.length - 1;
    else return;
    event.preventDefault();
    active = next;
    tabs[next].focus();
  }
</script>

<section id="projects" class="container" aria-labelledby="projects-heading">
  <div class="top">
    <h2 id="projects-heading" class="label"><span class="square"></span>Projects</h2>

    <div class="tabs" role="tablist" aria-label="Projects">
      {#each projects as item, i}
        <button
          bind:this={tabs[i]}
          id="project-tab-{i}"
          class="label tab"
          class:active={i === active}
          type="button"
          role="tab"
          aria-selected={i === active}
          aria-controls="project-panel"
          aria-label={item.name}
          tabindex={i === active ? 0 : -1}
          onclick={() => (active = i)}
          onkeydown={onKeydown}
        >
          0{i + 1}
        </button>
      {/each}
    </div>
  </div>

  <!-- One panel holds the whole project: photo, name, story and stat -->
  <div
    class="layout"
    role="tabpanel"
    id="project-panel"
    aria-labelledby="project-tab-{active}"
    tabindex="0"
  >
    <div class="card">
      {#key active}
        <enhanced:img
          class="photo"
          src={project.src}
          alt={project.alt}
          sizes="(min-width: 760px) 366px, 100vw"
        />
      {/key}
      <h3 class="label">{project.name}</h3>
      <p class="label meta">{project.meta}</p>
    </div>

    <div class="panel">
      <p class="story">{project.story}</p>
      <div>
        <p class="heading stat">{project.stat}</p>
        <p class="label">{project.statLabel}</p>
      </div>
    </div>
  </div>
</section>

<style>
  section {
    display: flex;
    flex-direction: column;
    gap: var(--stack);
    padding-top: var(--section-top);
    padding-bottom: var(--section-bottom);
  }

  p {
    margin: 0;
  }

  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  /* Section label: keep the small mono look, not the big h2 style */
  h2.label,
  h3.label {
    font-family: var(--font-mono);
    font-size: var(--text-label);
    font-weight: 400;
    font-stretch: normal;
    letter-spacing: 0.04em;
    line-height: 1.5;
  }

  .tabs {
    display: flex;
    gap: 4px;
  }

  .tab {
    justify-content: center;
    width: var(--tap);
    height: var(--tap);
    border: 1px solid var(--charcoal);
    background: transparent;
    color: var(--charcoal);
    cursor: pointer;

    &.active {
      background: var(--orange);
      border-color: var(--orange);
    }
  }

  .layout {
    display: flex;
    flex-wrap: wrap;
    gap: var(--gap);
  }

  .card {
    flex: 1 1 280px;
    max-width: 366px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .photo {
    width: 100%;
    height: auto;
    aspect-ratio: 3 / 4;
    object-fit: cover;
    background: var(--photo-bg);
    margin-bottom: 8px;
  }

  .meta {
    color: var(--muted);
  }

  .panel {
    flex: 999 1 420px;
    min-height: 620px;
    padding: 12px;
    background: var(--panel);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: var(--stack);
  }

  .story {
    max-width: 460px;
    font-size: var(--text-base);
    line-height: 1.5;
  }

  .stat {
    font-size: var(--text-stat);
    line-height: 0.9;
    margin-bottom: 8px;
  }

  @media (width <= 760px) {
    .card {
      max-width: none;
    }
    .panel {
      min-height: 480px;
    }
  }
</style>
