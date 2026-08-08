<script>
    // @ts-nocheck

  import Navbar from "../components/navbar/navbar.svelte";
  import bg from "../assets/images/bg/3.jpg"
  import { teamData } from "../data/data";
  import FaqAbout from "../components/faq-about.svelte";
  import Faq from "../components/faq.svelte";
  import GetInTouch from "../components/get-in-touch.svelte";
  import Footer from "../components/footer.svelte";

</script>

<Navbar navLight={true}/>


<section class="relative table w-full py-32 lg:py-44 bg-no-repeat bg-center bg-cover" style="background: url({bg});">
    <div class="absolute inset-0 bg-black opacity-80"></div>
    <div class="container relative">
        <div class="grid grid-cols-1 text-center mt-10">
            <h3 class="md:text-3xl text-2xl md:leading-normal leading-normal font-semibold text-white">Instructors</h3>
        </div>
    </div>
</section>
<div class="relative">
    <div class="shape overflow-hidden z-1 text-white dark:text-slate-900">
        <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor"></path>
        </svg>
    </div>
</div>

<section class="relative lg:py-24 py-16">
    <div class="container relative">
        <div class="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6">
            {#each teamData as item}
                <div class="group text-center">
                    <div class="relative inline-block mx-auto rounded-full overflow-hidden">
                        <img src={item.image} class="" alt="">
                        <div class="absolute inset-0 bg-gradient-to-b from-transparent to-black rounded-full opacity-0 group-hover:opacity-100 duration-500"></div>
    
                        <ul class="list-none absolute start-0 end-0 -bottom-20 group-hover:bottom-5 duration-500">
                            {#each item.social as el}
                                <li class="inline mx-[2px]"><a href="#!" aria-label="btn" class="size-8 inline-flex items-center justify-center tracking-wide align-middle duration-500 text-base text-center bg-violet-600 text-white rounded-full"><i data-feather={el} class="size-4"></i></a></li>
                            {/each}
                            
                        </ul>
                    </div>
    
                    <div class="content mt-3">
                        <a href="#!" class="text-lg font-medium hover:text-violet-600 duration-500">{item.name}</a>
                        <p class="text-slate-400">{item.position}</p>
                    </div>
                </div>
            {/each}
        </div>
    </div>

    <div class="container relative md:mt-24 mt-16">
        <div class="grid md:grid-cols-12 grid-cols-1 items-center gap-6">
            <FaqAbout/>

            <div class="lg:col-span-6 md:col-span-5">
                <h4 class="mb-4 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">Questions & Answers</h4>
                <p class="text-slate-400 max-w-xl mx-auto">Discover a world of knowledge and opportunities with our online education platform pursue a new career.</p>

                <Faq/>
            </div>
        </div>
    </div>

    <div class="container relative lg:mt-24 mt-16">
        <GetInTouch/>
    </div>
</section>
<Footer/>