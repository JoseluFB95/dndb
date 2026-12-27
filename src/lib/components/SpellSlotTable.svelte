<script lang="ts">
    import type { LevelSpellSlots } from '#lib/model/interfaces.ts'; // or your inferred type
    let { levelSpellSlots, title = 'Espacios de conjuro' }: { levelSpellSlots: LevelSpellSlots[]; title?:string} = $props();
</script>

<div class="feature-spell-slots">
  <div class="section-title">{title}</div>
  <table>
    <thead>
      <tr>
        <td>Class lvl</td>
        <td>Trucos</td>
        <td>Lvl 1</td>
        <td>Lvl 2</td>
        <td>Lvl 3</td>
        <td>Lvl 4</td>
        <td>Lvl 5</td>
        <td>Lvl 6</td>
        <td>Lvl 7</td>
        <td>Lvl 8</td>
        <td>Lvl 9</td>
      </tr>        
    </thead>
    <tbody>
      {#each levelSpellSlots as lSS}<tr>
          <td>{lSS.classLevel}</td>
          {#each lSS.spellSlots as sS}<td>{sS.slots}</td>{/each}
      </tr>{/each}        
    </tbody>
  </table>
</div>

<style>
    table {
        padding:10px;
    }
    thead {
        font-weight: bold;
    }
    thead, td {
        padding: 5px;
        text-align: center;
        border-bottom: 1px dotted #8888
    }
</style>