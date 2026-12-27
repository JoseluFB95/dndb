<script lang="ts">
    import Feature from '#lib/components/Feature.svelte';
    import CharacteristicTable from '#lib/components/CharacteristicTable.svelte';
    import SpellSlotTable from '#lib/components/SpellSlotTable.svelte';
    import SpellList from '#lib/components/SpellList.svelte';
    let { data } = $props();

    // rune state: which view is active
    let view = $state<'sheet' | 'spells' | 'learnable'>('sheet');
</script>

<div class="header">
    <div class="title">{data.character.name}</div>
</div>

<!--
TODO: character info (height, classes, level, maxHP, ...)
-->

<CharacteristicTable fullCharacteristic={data.characteristicSection}/>

{#if data.characterFeatures}<div class="character-features">
    <div class="section-title">Rasgos</div>
    <div class="feature-list">
    {#each data.characterFeatures as cF}<Feature featureInfo={cF} list={true}/>{/each}
    </div>
</div>{/if}

{#if data.characterSpellSlots}
    <SpellSlotTable levelSpellSlots={data.characterSpellSlots} title="Espacios de conjuro"/>
{/if}

{#if data.characterSpells}<div class="character-spells">
  <div class="section-title">Conjuros preparados</div>
  {#each data.characterSpells as spellLevel}
    <SpellList {spellLevel}/>
  {/each}
</div>{/if}

<!--
<nav>
    <button onclick={() => (view = 'sheet')}>Sheet</button>
    <button onclick={() => (view = 'spells')}>My spells</button>
    <button onclick={() => (view = 'learnable')}>Learnable</button>
    <button onclick={() => window.print()}>Print</button>
</nav>

{#if view === 'sheet'}
    -- stats, class levels, abilities... -- (This used to be a comment, you know.)
    <p>Level {data.charClasses.map((c) => `${c.name} ${c.level}`).join(' / ')}</p>
{:else if view === 'spells'}
    {#snippet spellList(list: typeof data.learnable)}
        <ul>
            {#each list as s (s.id)}
                <li>Lvl {s.LVL} — {s.NAME}</li>
            {/each}
        </ul>
    {/snippet}
    {@render spellList(data.known)}
{:else}
    <ul>
        {#each data.learnable as s (s.id)}
            <li>Lvl {s.LVL} — {s.NAME}</li>
        {/each}
    </ul>
{/if}

-->