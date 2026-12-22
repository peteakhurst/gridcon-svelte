<script lang="ts">
  import Logo from "#lib/components/Logo.svelte";

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#projects", label: "Projects" },
    { href: "#about", label: "About" },
  ];

  let scrolled = $state(false);

  $effect(() => {
    const onScroll = () => {
      scrolled = window.scrollY > 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  });
</script>

<header class="container" class:scrolled>
  <a class="logo" href="#top" aria-label="Gridcon Concrete Structures, home">
    <span class="logo-mark"><Logo width="128" /></span>
    <span class="logo-text">Concrete<br />Structures</span>
  </a>
  <nav aria-label="Main">
    {#each navLinks as link}
      <a href={link.href} class="label nav-link">{link.label}</a>
    {/each}
    <a class="label enquire" href="#contact">
      <span class="square"></span>Enquire ↗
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
    background: var(--charcoal);
    color: var(--white);
    padding: 0 14px;
    min-height: var(--tap);

    &:hover {
      color: var(--orange);
    }
  }

  @media (max-width: 768px) {
    .nav-link {
      display: none;
    }
  }
</style>
