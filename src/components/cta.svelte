<script>
    // @ts-nocheck

  import { counterData } from "../data/data";
  import Countup from "svelte-countup";
   import bg from "../assets/images/bg/2.jpg" 
</script>
<section class="relative py-24 bg-no-repeat bg-center bg-fixed bg-cover" style="background: url({bg});">
    <div class="absolute inset-0 bg-black/60"></div>
    <div class="container relative">
        <div class="grid lg:grid-cols-12 grid-cols-1 md:text-start text-center justify-center">
            <div class="lg:col-start-2 lg:col-span-10">
                <div class="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-2 items-center gap-6">
                    {#each counterData as item}
                        <div class="counter-box text-center">
                            <h1 class="text-white lg:text-5xl text-4xl font-semibold mb-2"><Countup class="counter-value" value={item.value}>1010</Countup>{item.symbol}</h1>
                            <h5 class="counter-head text-white uppercase font-medium">{item.title}</h5>
                        </div>
                    {/each}
                </div>
            </div>
        </div>
    </div>
</section>