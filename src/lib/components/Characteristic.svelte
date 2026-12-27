<script lang="ts">
    import { abilityModifier, modStr } from '#lib/dnd/mechanics.ts';
    import type { FullCharacteristic } from '#lib/model/interfaces.ts';
    let { characteristic }: { characteristic:FullCharacteristic } = $props();
</script>

<div class="characteristic">
    <div class="characteristic-header">
        <div class="characteristic-title">{characteristic.name}</div>
        <div class="characteristic-box">
            <div class="caption">Valor:</div>
            <div class="characteristic-value">{characteristic.value}</div>
        </div>
        <div class="characteristic-box">
            <div class="caption">Mod:</div>
            <div class="characteristic-mod">{modStr(abilityModifier(characteristic.value))}</div>
        </div>
    </div>
    <table class="characteristic-skills">
        <thead>
            <tr>
                <td class="skill-name">Habilidad</td>
                <td>Bonus [BC]</td>
            </tr>
        </thead>
        <tbody>
            {#each characteristic.skills as sk}<tr>
                <td class="skill-name">{sk.name}</td>
                <td class="bc">{#if sk.competence}{sk.competence}{:else}{0}{/if}</td>
            </tr>{/each}
        </tbody>
    </table>
</div>

<style>
    .characteristic {
        padding: 10px;
        border: 1px dotted #0003;
    }
    .characteristic-header {
        display: grid;
        grid-template-columns: 3fr 1fr 2fr;
        grid-template-rows: 1fr 2fr;
        padding: 5px;
    }
    .characteristic-title {
        grid-column: 1;
        grid-row: 1 / span 2;
        font-size: 1.25em;
        font-weight: bold;
        align-self: center;
        padding-left: 20px;
    }
    .characteristic-box{
        grid-row: 1 / span 2;
    }
    .characteristic-mod{
        font-size: 1.25em;
        font-style: italic;
    }
    .caption {
        font-size: 0.75em;
    }
    .characteristic-skills{
        padding: 5px;
        padding-left: 20px;
    }
    thead{
        font-size: 0.75em;
        border: 1px dotted #8888;
    }
    .bc{
        text-align: center;
    }
    td {
        padding: 2px 6px;
    }
    .skill-name {
        min-width: 200px;
    }
</style>