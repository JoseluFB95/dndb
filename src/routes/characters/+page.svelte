<script lang="ts">
    let { data } = $props();

    type Character = (typeof data.characters)[number];
</script>

<h1>Characters</h1>
<ul>
    {#each data.characters as c (c.id)}
        <li><a href={`/characters/${c.id}`}>{c.name}</a></li>
    {/each}
</ul>

<p>{data.characters.length} characters</p>