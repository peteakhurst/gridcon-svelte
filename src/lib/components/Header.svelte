<script lang="ts">
  import Logo from "#lib/components/Logo.svelte";

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#projects", label: "Projects" },
    { href: "#about", label: "About" },
  ];

  let scrolled = $state(false);
  let menuOpen = $state(false);
  let menuButton: HTMLButtonElement | undefined = $state();

  $effect(() => {
    const onScroll = () => {
      scrolled = window.scrollY > 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  });

  function closeMenu() {
    menuOpen = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && menuOpen) {
      menuOpen = false;
      menuButton?.focus();
    }
  }
</script>

<svelte:window onkeydown={onKeydown} />

<header class="container" class:scrolled>
  <a class="logo" href="#top" aria-label="Gridcon Concrete Structures, home">
    <span class="logo-mark"><Logo width="128" aria-hidden="true" /></span>
    <span class="logo-text">Concrete<br />Structures</span>
  </a>

  <nav aria-label="Main">
    <button
      bind:this={menuButton}
      class="label menu-button"
      type="button"
      aria-expanded={menuOpen}
      aria-controls="nav-links"
      onclick={() => (menuOpen = !menuOpen)}
    >
      {menuOpen ? "Close" : "Menu"}
    </button>

    <ul id="nav-links" class:open={menuOpen}>
      {#each navLinks as link}
        <li><a href={link.href} class="label nav-link" onclick={closeMenu}>{link.label}</a></li>
      {/each}
    </ul>

    <a class="label enquire" href="#contact" onclick={closeMenu}>
      <span class="square single"></span>Enquire ↗
    </a>
  </nav>
</header>

<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-block: 14px;
    position: sticky;
    top: 0;
    z-index: 10;
    background: var(--white);
    border-bottom: 1px solid transparent;
    transition: border-color 0.2s;
  }

  header.scrolled {
    border-bottom-color: var(--charcoal);
  }

  nav {
    display: flex;
    align-items: center;
    gap: 28px;
  }

  ul {
    display: flex;
    align-items: center;
    gap: 28px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .nav-link {
    min-height: var(--tap);
  }

  .logo {
    display: flex;
  }

  .logo-mark {
    padding: 10px 14px;
    background: var(--orange);
    color: var(--charcoal);
  }

  .logo-text {
    display: flex;
    align-items: center;
    padding-inline: 12px;
    background: var(--charcoal);
    color: var(--white);
    font-size: 13px;
    line-height: 1.1;
  }

  .enquire {
    white-space: nowrap;
    background: var(--charcoal);
    color: var(--white);
    padding: 0 14px;
    min-height: var(--tap);

    &:hover {
      color: var(--orange);
    }
  }

  .menu-button {
    display: none;
    min-height: var(--tap);
    padding-inline: 14px;
    border: 1px solid var(--charcoal);
    background: transparent;
    cursor: pointer;
  }

  /* Phones: the three section links move into a drop-down under the header */
  @media (max-width: 768px) {
    nav {
      gap: 8px;
    }

    .menu-button {
      display: flex;
    }

    ul {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      flex-direction: column;
      align-items: stretch;
      gap: 0;
      padding: 8px var(--gutter) 16px;
      background: var(--white);
      border-bottom: 1px solid var(--charcoal);
    }

    ul.open {
      display: flex;
    }

    .nav-link {
      border-bottom: 1px solid var(--border);
    }
  }

  /* Narrow phones: drop the small "Concrete Structures" text so the header fits */
  @media (max-width: 440px) {
    .logo-text {
      display: none;
    }
  }
</style>
