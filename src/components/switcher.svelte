<script>
    // @ts-nocheck
  import { onMount } from "svelte";
  import feather from 'feather-icons'

    let htmlTag
    let scroll = false

    onMount(()=>{
        feather.replace()
        htmlTag= document.getElementsByTagName("html")[0]
        window.addEventListener('scroll', handleScroll);
    })


    const changeThem = (e) => {
        e.preventDefault();
        
        if (event.target.innerText === "LTR") {
        htmlTag.dir = "ltr"
        }
        else {
        htmlTag.dir = "rtl"
        } 
    }

    const changeMode = (e) => {
        e.preventDefault();
        if (htmlTag.className.includes("dark")) {
            htmlTag.className = 'light'
        } else {
            htmlTag.className = 'dark'
        }
    }

    const handleScroll = () =>{
        if (
            document.body.scrollTop >= 400 ||
            document.documentElement.scrollTop >= 400
        ) {
            scroll = true
        } else {
            scroll = false
        }
    }

    const topFunction = () =>{
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

</script>

<div class="fixed top-1/4 -right-2 z-3">
    <span class="relative inline-block rotate-90">
        <input type="checkbox" class="checkbox opacity-0 absolute" id="chk" on:change={(e)=>changeMode(e)} />
        <label class="label bg-slate-900 dark:bg-white shadow dark:shadow-gray-700 cursor-pointer rounded-full flex justify-between items-center p-1 w-[60px] h-8" for="chk">
            <i class="iconoir-half-moon text-yellow-500 align-middle ps-1 text-[16px] relative z-1"></i>
            <i class="iconoir-sun-light text-yellow-500 align-middle pe-1 text-[16px] relative z-1"></i>
            <span class="ball bg-white dark:bg-slate-900 rounded-full absolute top-[2px] left-[2px] size-7"></span>
        </label>
    </span>
</div>

<div class="fixed top-[40%] -right-3 z-50">
    <a href="#!" id="switchRtl">
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <span class="py-1 px-3 relative inline-block rounded-t-md -rotate-90 bg-white dark:bg-slate-900 shadow-md dark:shadow dark:shadow-gray-800 font-semibold rtl:block ltr:hidden" on:click={(e)=>changeThem(e)}>LTR</span>
         <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <span class="py-1 px-3 relative inline-block rounded-t-md -rotate-90 bg-white dark:bg-slate-900 shadow-md dark:shadow dark:shadow-gray-800 font-semibold ltr:block rtl:hidden" on:click={(e)=>changeThem(e)}>RTL</span>
    </a>
</div>

<!-- svelte-ignore a11y_consider_explicit_label -->
<a href="#!" on:click={()=>topFunction()} id="back-to-top" class="{`back-to-top fixed  rounded-full z-10 bottom-5 end-5 size-8 text-center bg-violet-600 text-white flex justify-center items-center ${scroll ? '' : 'hidden'}`}"><i data-feather="arrow-up" class="size-4"></i></a>