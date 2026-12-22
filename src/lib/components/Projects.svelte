<script lang="ts">
  // Placeholder photos from Unsplash: swap for Gridcon's own project photos.
  import elsternwick from "#lib/assets/photos/project-elsternwick.jpg";
  import caulfield from "#lib/assets/photos/project-caulfield.jpg";
  import prahran from "#lib/assets/photos/project-prahran.jpg";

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

  function onKeydown(event: KeyboardEvent) {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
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

<section id="projects" class="container">
  <p class="label"><span class="square"></span>Projects</p>

  <div class="layout">
    <div class="card">
      <img class="photo" src={project.src} alt={project.alt} />
      <p class="label">{project.name}</p>
      <p class="label meta">{project.meta}</p>
    </div>

    <div class="panel" role="tabpanel" id="project-panel" aria-labelledby="project-tab-{active}">
      <p class="story">{project.story}</p>
      <div>
        <p class="heading stat">{project.stat}</p>
        <p class="label">{project.statLabel}</p>
      </div>

      <div class="tabs" role="tablist" aria-label="Projects" aria-orientation="vertical">
        {#each projects as item, i}
          <button
            bind:this={tabs[i]}
            id="project-tab-{i}"
            class="label tab"
            class:active={i === active}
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
    aspect-ratio: 3 / 4;
    object-fit: cover;
    background: var(--photo-bg);
    margin-bottom: 8px;
  }

  .meta {
    color: var(--muted);
  }

  .panel {
    position: relative;
    flex: 999 1 420px;
    min-height: 620px;
    padding: 12px;
    padding-right: calc(12px + var(--tap) + 12px);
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

  .tabs {
    position: absolute;
    top: 12px;
    right: 12px;
    display: flex;
    flex-direction: column;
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

  @media (width <= 760px) {
    .card {
      max-width: none;
    }
    .panel {
      min-height: 480px;
    }
  }
</style>
