<script lang="ts">
    import { formatSpellCastingTime, formatRange, formatSpellDuration, formatSpellRequirements } from '#lib/dnd/mechanics.ts';
    import type { Spell } from '#lib/model/interfaces.ts'; // or your inferred type
    let { spell, compact = false }: { spell: Spell; compact?: boolean } = $props();
    import SpellFeature from '#lib/components/SpellFeature.svelte';
</script>

<article class:compact>
    <div class="spell-info">
        <div class="spell-header">
            <div class="spell-title">{spell.name}</div>
            <div class="spell-subtitle">
                {#if spell.featName}<span>{spell.featName} - </span>{/if}
                <span>{spell.school}</span>
                {#if spell.phbPage}<span> - PHB Page: {spell.phbPage}</span>{/if}                
            </div>
        </div>
        <div class="spell-details">
            <SpellFeature title="Tiempo de lanzamiento" value={formatSpellCastingTime(spell.casting, spell.ritual)} columnStart=2 rowStart=1 columnSpan=2/>
            <SpellFeature title="Alcance" value={formatRange(spell.range)} columnStart=1 rowStart=2/>
            <SpellFeature title="Duración del conjuro" value={formatSpellDuration(spell.duration, spell.concentration)} columnStart=1 rowStart=1/>
            <SpellFeature title="Requisitos de lanzamiento" value={formatSpellRequirements(spell.verbal, spell.somatic, spell.material)} columnStart=2 columnSpan=2 rowStart=2/>
        </div>
        <div class="spell-body">
            {spell.effect}
            {#if spell.upcast}<div class="spell-upcast">
            {#if spell.level == 0}Evolución de truco: 
            {:else}Con espacio de conjuro de mayor nivel:
            {/if}
            {spell.upcast}
            </div>{/if}
        </div>
    </div>
</article>

<style>
    article { border: 1px solid var(--border); border-radius: 6px; padding: 0.5rem; margin: 5px}
    .spell-title {
        font-weight: bold;
        font-size: 1.25em;
    }
    .spell-header {
        padding:10px 5px;
    }
    .spell-subtitle  {
        font-size: 0.75em;
        font-style: italic;
    }
    article.compact .spell-details { display: none; }
    .spell-details {
        padding: 5px;
        border-top: 1px solid;
        border-bottom: 1px solid;
    }
    .spell-body {
        padding: 10px 5px;
    }
    .spell-details {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 5px
    }
    .spell-upcast {
        font-style: italic;
        padding-top: 0.5em;
    }
</style>