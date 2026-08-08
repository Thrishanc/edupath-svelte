<script>
    import {Link} from 'svelte-routing'
    import feather from 'feather-icons'
  import { onMount } from 'svelte';

    onMount(()=>{
        feather.replace()
    })
</script>

<div class="fixed bottom-3 end-3 z-10">
    <Link to="/" class="size-8 flex bg-violet-600 text-white justify-center items-center rounded-full back-button"><i data-feather="arrow-left" class="size-4"></i></Link>
</div>