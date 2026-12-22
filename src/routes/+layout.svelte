<script lang="ts">
  import "@fontsource/russo-one";
  import "@fontsource-variable/archivo/wdth.css";
  import "@fontsource-variable/jetbrains-mono";
  import "#lib/styles/global.css";
  import favicon from "#lib/assets/favicon.svg";
  import type { LayoutProps } from "./$types";

  import Header from "#lib/components/Header.svelte";
  import Footer from "#lib/components/Footer.svelte";
  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="icon" href={favicon} type="image/svg+xml" />
  <meta name="theme-color" content="#ffffff" />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<Header />
<main id="main">
  {@render children()}
</main>
<Footer />
