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
</div>

<!--
<h1>Features in DB: {data.fullList.length}</h1>
<ul>
  {#each data.fullList as f}
    <li><a href="/features/{f.id}">{f.featName}</a></li>
  {/each}
</ul>

-->