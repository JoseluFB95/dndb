<script lang="ts">
    let { title, value = '-', columnStart = 'auto', columnSpan = '1', rowStart = 'auto', rowSpan = '1' }: { title: string; value?: any | null; columnStart?: string; columnSpan?: string; rowStart?: string; rowSpan?: string } = $props();
</script>


<div class="spell-feature"
    style:grid-column="{columnStart} / span {columnSpan}"
    style:grid-row="{rowStart} / span {rowSpan}">
    <div class="spell-feature-title">
        {title}:
    </div>
    <div class="spell-feature-value">
        {#if value}{value}
        {:else}-
        {/if}
    </div>
</div>

<style>
    .spell-feature-title {
        font-size: 0.75em;
    }
</style>