<script lang="ts">
    import type { SpellLevel } from '#lib/model/interfaces.ts'; // or your inferred type
    let { spellLevel, compact = false }: { spellLevel: SpellLevel; compact?: boolean } = $props();
    import Spell from '#lib/components/Spell.svelte';
</script>

<article>
    <div class="spell-level">
        <div class="spell-level-header">
            {#if spellLevel.spellLevel == 0}
            Trucos (conjuros de nivel 0)
            {:else}
            Conjuros de nivel {spellLevel.spellLevel}
            {/if}
        </div>
        {#each spellLevel.spells as spell}<Spell {spell} {compact} />{/each}
    </div>
</article>

<style>
    article { border: 1px solid var(--border); border-radius: 6px; padding: 0.5rem; }
    article .spell-level-header {
        font-size: 1.5em;
        font-weight: bold;
        padding: 15px 5px 10px 5px;
    }
</style>