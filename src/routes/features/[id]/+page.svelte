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
  {#if data.featureSpells}
  <div class="feature-spells">
    <h3>Feature spells</h3>
    {#each data.featureSpells as fS}
      <div class="spell-level-header">
        {#if fS.spellLevel == 0}
          Trucos (conjuros de nivel 0)
        {:else}
          Conjuros de nivel {fS.spellLevel}
        {/if}
      </div>
      {#each fS.spells as s}<div class="spell-info">
        <div class="spell-header">
          <div class="spell-title">{s.name}</div>
          {#if s.phbPage}<div class="spell-reference">
            PHB Page: {s.phbPage}
          </div>{/if}
        </div>
        <div class="spell-details">
          <div class="spell-feature">
            <div class="spell-feature-title">
              School:
            </div>
            <div class="spell-feature-value">
              {s.school}
            </div>
          </div>
          <div class="spell-feature">
            <div class="spell-feature-title">
              Casting:
            </div>
            <div class="spell-feature-value">
              {s.casting}
            </div>
          </div>
          <div class="spell-feature">
            <div class="spell-feature-title">
              Range:
            </div>
            <div class="spell-feature-value">
              {s.range}
            </div>
          </div>
          <div class="spell-feature">
            <div class="spell-feature-title">
              Duration:
            </div>
            <div class="spell-feature-value">
              {s.duration}
            </div>
          </div>
          <div class="spell-feature">
            <div class="spell-feature-title">
              Concentration:
            </div>
            <div class="spell-feature-value">
              {s.concentration}
            </div>
          </div>
        </div>
        <div class="spell-body">
          {s.effect}
          {#if s.upcast}<div class="spell-upcast">
            {#if s.level == 0}Evolución de truco: 
            {:else}Con espacio de conjuro de mayor nivel:
            {/if}
            {s.upcast}
          </div>{/if}
        </div>
      </div>{/each}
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