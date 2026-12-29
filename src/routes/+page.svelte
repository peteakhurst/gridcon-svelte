<script lang="ts">
  import { business, structuredData } from "#lib/business.ts";
  import Hero from "#lib/components/Hero.svelte";
  import Intro from "#lib/components/Intro.svelte";
  import Projects from "#lib/components/Projects.svelte";
  import Services from "#lib/components/Services.svelte";
  import Audience from "#lib/components/Audience.svelte";
  import Director from "#lib/components/Director.svelte";
  import Enquiry from "#lib/components/Enquiry.svelte";

  const title = "Gridcon Concrete Structures | Basements & Formwork, Melbourne";
  const description =
    "Melbourne concrete structure contractor for residential and commercial builds: design and construct, basements, suspended slabs and formwork.";
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="{business.url}/" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={business.name} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content="{business.url}/" />
  <meta property="og:image" content="{business.url}/og.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />

  {@html `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`}
</svelte:head>

<Hero />
<Intro />
<Projects />
<Services />
<Audience />
<Director />
<Enquiry />
