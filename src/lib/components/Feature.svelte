<script lang="ts">
    let { featureInfo, list = false }: { featureInfo: any; list?: boolean } = $props();
</script>

<div class:list>
    <div class="header">
        <div class="title">{featureInfo.featName}</div>
        {#if featureInfo.classId || featureInfo.featPHBPage}<div class="subtitle">
            {#if featureInfo.classId}{featureInfo.className} Lvl.{featureInfo.featLevel}{/if}
            {#if featureInfo.classId && featureInfo.featPHBPage} · {/if}
            {#if featureInfo.featPHBPage} Página PHB: {featureInfo.featPHBPage}{/if}
        </div>{/if}
    </div>
    <div class="description">
        {featureInfo.description}
        {#if featureInfo.featExtraInfo}
            <div class="specific-info">{featureInfo.featExtraInfo}</div>
        {/if}
        {#if featureInfo.characteristicName}
            <br/><span class="linked-characteristic">Vinculado a: {featureInfo.characteristicName}</span>
        {/if}
    </div>

    {#if featureInfo.featureOptions}<div class="feature-options">
    <div class="section-title">Opciones del rasgo:</div>
    {#each featureInfo.featureOptions as fo}
        <p class="feature-option">
        <b>{fo.name}: </b>
        {#if fo.classLevelReq}<i>[Requiere nivel {fo.classLevelReq}]</i>{/if}
        {fo.description}
        </p>
    {/each}
    </div>{/if}
</div>

<style>
    .list { border: 1px solid var(--border); border-radius: 6px; padding: 0.5rem; }
    .description {
        padding: 10px;
        background-color: #00000015;
    }
</style>