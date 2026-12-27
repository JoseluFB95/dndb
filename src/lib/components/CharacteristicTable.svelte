<script lang="ts">
    import Characteristic from '#lib/components/Characteristic.svelte';
    import type { FullCharacteristic } from '#lib/model/interfaces.ts'; // or your inferred type
    let { fullCharacteristic }: { fullCharacteristic: FullCharacteristic[] } = $props();
</script>

<div class="character-characteristics">
    <div class="section-title">Características</div>
    <div class="characteristic-table">
        {#each fullCharacteristic as ch}
            <Characteristic characteristic={ch}/>
        {/each}
    </div>
</div>


<style>
    .characteristic-table {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
    }
</style>