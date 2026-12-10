<script lang="ts">
  import { abilityModifier, modStr } from '#lib/dnd/mechanics.ts';
    import type { PageProps } from './$types';

    let { data } = $props();

    // rune state: which view is active
    let view = $state<'sheet' | 'spells' | 'learnable'>('sheet');
</script>

<header>
    <h1>{data.character.name}</h1>

    <!--
    TODO: character info (height, classes, level, maxHP, ...)
    -->

    <h3>Características</h3>

    <div class="characteristics-section">
        {#each data.characteristicSection as ch}
        <section class="characteristic">
            <h4 class="characteristic-name">{ch.name}</h4>
            <p><span class="characteristic-value">{ch.value}</span> <span class="characteristic-modifier">{modStr(abilityModifier(ch.value))}</span></p>
            <ul class="characteristic-skills">
                {#each ch.skills as sk}
                <li class:proficient={sk.competence > 0} class:expertise={sk.competence > 1}>{sk.name}</li>
                {/each}
            </ul>
        </section>
        {/each}
    </div>

    <h3>Rasgos</h3>

    <div class="features-section">
        {#each data.featureInformation as fi}
        <section class="feature">
            <h4 class="feature-name">{fi.featName}</h4>
            <p>{fi.featDescription}</p>
            <!--
            <p><span class="characteristic-value">{ch.value}</span> <span class="characteristic-modifier">{modStr(abilityModifier(ch.value))}</span></p>
            <ul class="characteristic-skills">
                {#each ch.skills as sk}
                <li class:proficient={sk.competence > 0} class:expertise={sk.competence > 1}>{sk.name}</li>
                {/each}
            </ul>
            -->
        </section>
        {/each}
    </div>

    <nav>
        <button onclick={() => (view = 'sheet')}>Sheet</button>
        <button onclick={() => (view = 'spells')}>My spells</button>
        <button onclick={() => (view = 'learnable')}>Learnable</button>
        <button onclick={() => window.print()}>Print</button>
    </nav>
</header>

<!--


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