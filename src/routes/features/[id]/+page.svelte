<script lang="ts">
  let { data } = $props();
</script>

FEAT FEATURING

<div class="feature-header">
  <h1>{data.feat.featName}</h1>
  {#if data.feat.classId || data.feat.phbPage}
    <div class="feature-subtitle">
      {#if data.feat.classId}{data.feat.className}{/if}
      {#if data.feat.classId && data.feat.phbPage} · {/if}
      {#if data.feat.phbPage}PHB p. {data.feat.phbPage}{/if}
    </div>
  {/if}
</div>

<div class="feature-body">
  <p class="description">{data.feat.description}</p>
  {#if data.featureOptionSection}
  <div class="feature-options">
    <h3>Feature options</h3>
    {#each data.featureOptionSection as fo}
      <p class="feature-option">
        <b>{fo.name}: </b>
        {#if fo.classLvlReq}<i>Requiere nivel {fo.classLvlReq}</i>{/if}
        {fo.description}
      </p>
    {/each}
  </div>
  {/if}
    {#if data.featureSpellSlots}
  <div class="feature-spell-slots">
    <h3>Spell slots</h3>
    <table>
      <thead>
        <tr>
          <td>Feat level</td>
          <td>Cantrips</td>
          <td>Lvl 1 slots</td>
          <td>Lvl 2 slots</td>
          <td>Lvl 3 slots</td>
          <td>Lvl 4 slots</td>
          <td>Lvl 5 slots</td>
          <td>Lvl 6 slots</td>
          <td>Lvl 7 slots</td>
          <td>Lvl 8 slots</td>
          <td>Lvl 9 slots</td>
        </tr>        
      </thead>
      <tbody>
        {#each data.featureSpellSlots as fSS}
          <tr>
            <td>{fSS.classLevel}</td>
            {#each fSS.spellSlots as sS}
            <td>{sS.slots}</td>
            {/each}
          </tr>
        {/each}        
      </tbody>
    </table>
  </div>
  {/if}
  {#if data.fSpells}
  <div class="feature-spells">
    <h3>Feature spells</h3>
    {#each data.fSpells as fS}
      <p class="feature-spell">
        <b>{fS.name}: </b>
        {fS.effect}
      </p>
    {/each}
  </div>
  {/if}
</div>

<!--
<h1>Features in DB: {data.fullList.length}</h1>
<ul>
  {#each data.fullList as f}
    <li><a href="/features/{f.id}">{f.featName}</a></li>
  {/each}
</ul>

-->