<script lang="ts">
  let { data } = $props();
</script>

<h1>Features in DB: {data.fullList.length}</h1>
<ul>
  {#each data.fullList as f}
    <li><a href="/features/{f.id}">{f.featName}</a></li>
  {/each}
</ul>