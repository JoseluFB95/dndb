<script lang="ts">
  let { data } = $props();
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>


<p>Let's try this: <a href={`/characters`}>Characters</a></p>


<p>Spells in DB: {data.spells.length}</p>
<ul>
  {#each data.spells as s}
    <li>{s.name}</li>
  {/each}
</ul>