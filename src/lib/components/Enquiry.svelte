<script lang="ts">
  import type { FullAutoFill } from "svelte/elements";

  const fields: { name: string; label: string; type?: string; autocomplete: FullAutoFill }[] = [
    { name: "company", label: "Company name", autocomplete: "organization" },
    { name: "position", label: "Position", autocomplete: "organization-title" },
    { name: "firstName", label: "First name", autocomplete: "given-name" },
    { name: "lastName", label: "Last name", autocomplete: "family-name" },
    { name: "email", label: "Email", type: "email", autocomplete: "email" },
    { name: "phone", label: "Phone", type: "tel", autocomplete: "tel" },
  ];
</script>

<section id="contact" class="container">
  <div class="intro">
    <p class="label"><span class="square"></span>Enquire</p>
    <h2>Got a project?<br />Let's talk concrete.</h2>
  </div>

  <!-- TODO: point this at a form handler once hosting is chosen. -->
  <form method="POST" onsubmit={(e) => e.preventDefault()}>
    {#each fields as field}
      <label>
        <span class="label">{field.label}</span>
        <input
          name={field.name}
          type={field.type ?? "text"}
          autocomplete={field.autocomplete}
          required={field.name !== "position"}
        />
      </label>
    {/each}

    <label class="full">
      <span class="label">Enquiry details</span>
      <textarea name="details" rows="3" required></textarea>
    </label>

    <button class="label pill full" type="submit">
      Submit enquiry <span aria-hidden="true">↗</span>
    </button>
  </form>
</section>

<style>
  section {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
    gap: var(--stack);
    padding-top: var(--section-top);
    padding-bottom: var(--section-bottom);
    border-top: 1px solid var(--charcoal);
  }

  .intro p {
    margin: 0 0 var(--stack);
  }

  h2 {
    margin: 0;
    font-size: var(--text-cta);
    line-height: 0.95;
  }

  form {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 28px 20px;
    align-content: start;
  }

  .full {
    grid-column: 1 / -1;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  input,
  textarea {
    width: 100%;
    padding: 10px 0;
    border: 0;
    border-bottom: 1px solid var(--charcoal);
    border-radius: 0;
    background: transparent;
    font: inherit;
    font-size: var(--text-base);
    color: var(--charcoal);
    resize: vertical;
  }

  .pill {
    justify-content: space-between;
    max-width: 366px;
    min-height: var(--tap);
    padding-inline: 12px;
    border: 0;
    background: var(--orange);
    color: var(--charcoal);
    cursor: pointer;

    &:hover {
      background: var(--charcoal);
      color: var(--white);
    }
  }
</style>
