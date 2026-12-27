<script lang="ts">
  let { data } = $props();
  import Feature from '#lib/components/Feature.svelte';
  import SpellList from '#lib/components/SpellList.svelte';
  import SpellSlotTable from '#lib/components/SpellSlotTable.svelte';
</script>

<Feature featureInfo={data.feat} list={false}/>

{#if data.featureSpellSlots}<SpellSlotTable levelSpellSlots={data.featureSpellSlots} title="Ranuras de conjuro de rasgo"/>{/if}

{#if data.featureSpells}<div class="feature-spells">
  <div class="section-title">Conjuros del rasgo</div>
  {#each data.featureSpells as spellLevel}
    <SpellList {spellLevel}/>
  {/each}
</div>{/if}
