<script lang="ts">
    let { data } = $props();
</script>

<div class="header">
    <div class="title">Characters</div>
</div>

<ul>
    {#each data.characters as c (c.id)}
        <li><a href={`/characters/${c.id}`}>{c.name}</a></li>
    {/each}
</ul>