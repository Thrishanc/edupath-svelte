<script>

  import { partnerData } from "../data/data";

</script>
<div class="grid md:grid-cols-6 grid-cols-2 justify-center gap-6">
    {#each partnerData as item}
         <div class="mx-auto py-4">
             <img src={item} class="h-6" alt="">
         </div>
    {/each}
</div>