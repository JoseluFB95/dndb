<!-- src/lib/components/SpellCard.svelte -->
<script lang="ts">
    import type { Spell } from '#lib/server/schema'; // or your inferred type

    let { spell, compact = false }: { spell: Spell; compact?: boolean } = $props();
</script>

<article class:compact>
    <header>
        <h4>{spell.name}</h4>
        <span class="meta">Niv. {spell.lvl} · {spell.castingTime}</span>
    </header>
    <p class="effect">{spell.effect}</p>
</article>

<style>
    article { border: 1px solid var(--border); border-radius: 6px; padding: 0.5rem; }
    article.compact .effect { display: none; }
    ...
</style>

<!--
COMPONENT USAGE:

<script lang="ts">
    import SpellCard from '#lib/components/SpellCard.svelte';
</script>

{#each data.spells as spell (spell.id)}
    <SpellCard {spell} compact />
{/each}
-->