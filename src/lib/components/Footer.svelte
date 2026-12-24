<script lang="ts">
  import Logo from "#lib/components/Logo.svelte";

  const links = [
    { href: "#services", label: "Services" },
    { href: "#projects", label: "Projects" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Enquire" },
  ];
</script>

<footer>
  <div class="container inner">
    <div class="cols">
      <div>
        <p class="label"><span class="square"></span>Acknowledgement of Country</p>
        <p>
          Gridcon acknowledges the Traditional Custodians of the land on which we
          build, and pays respect to Elders past and present.
        </p>
      </div>

      <nav aria-label="Footer">
        <p class="label"><span class="square"></span>Explore</p>
        <ul>
          {#each links as link}
            <li><a href={link.href}>{link.label}</a></li>
          {/each}
        </ul>
      </nav>

      <div>
        <p class="label"><span class="square"></span>Get in touch</p>
        <address>
          <a href="mailto:griffen@gridconvic.com.au">griffen@gridconvic.com.au</a><br />
          <a href="tel:+61433335444">+61 433 335 444</a><br />
          49 Capella Crescent, Moorabbin VIC 3189<br />
          <a href="https://www.instagram.com/gridcon_vic/" rel="noopener">Instagram</a>
        </address>
        <p class="abn">ABN 86 689 850 093</p>
      </div>
    </div>

    <!-- Two copies stacked: the white one wipes across the orange on hover -->
    <div class="big-logo" aria-hidden="true">
      <Logo />
      <Logo class="wipe" />
    </div>
  </div>
</footer>

<style>
  footer {
    background: var(--footer);
    color: var(--white);
    font-size: var(--text-sm);
    line-height: 1.5;
  }

  .inner {
    display: flex;
    flex-direction: column;
    gap: 80px;
    padding-top: var(--section-top);
    padding-bottom: 100px;
    border-top: 1px solid var(--footer-line);
  }

  .cols {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: var(--stack);
  }

  .cols p {
    margin: 0 0 12px;
    max-width: 360px;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  address {
    font-style: normal;
  }

  a {
    color: var(--white);

    &:hover {
      color: var(--orange);
    }
  }

  .abn {
    margin-top: 12px;
    color: var(--footer-muted);
  }

  .big-logo {
    display: grid;
    color: var(--orange);

    & :global(svg) {
      grid-area: 1 / 1;
      width: 100%;
      height: auto;
    }

    & :global(.wipe) {
      color: var(--white);
      clip-path: inset(0 100% 0 0);
      transition: clip-path 0.7s cubic-bezier(0.65, 0, 0.35, 1);
    }

    &:hover :global(.wipe) {
      clip-path: inset(0 0 0 0);
    }
  }
</style>
