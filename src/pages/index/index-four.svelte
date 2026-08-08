<script>
    // @ts-nocheck
    import bg2 from '../../assets/images/bg/2.jpg'
    import bg3 from '../../assets/images/bg/3.jpg'
    import bg4 from '../../assets/images/bg/4.jpg'

    import Navbar from "../../components/navbar/navbar.svelte";
    import Tagline from "../../components/navbar/tagline.svelte";
    import Cta from '../../components/cta.svelte';
    import Team from '../../components/team.svelte';
    import Client from '../../components/client.svelte';
    import GetInTouch from '../../components/get-in-touch.svelte';
    import Footer from '../../components/footer.svelte';
    import About from '../../components/about.svelte';
    import Feature from '../../components/feature.svelte';
    import ListCourses from '../../components/list-courses.svelte';

    import { onMount } from 'svelte';
    import Swiper from 'swiper';
    import {Link} from 'svelte-routing'
    import { Autoplay } from 'swiper/modules';
    import { coursesData } from '../../data/data';

  let swiper;

  onMount(() => {
    swiper = new Swiper('.swiper', {
      slidesPerView: 1,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      modules:[Autoplay],
      speed:3000,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false, 
      },
      loop: true, 
    });
  });

</script>


<Tagline/>
<Navbar tagLine={true} navLight={true}/>

<section class="swiper mySwiper swiper-slider-hero relative block h-screen" id="home">
    <div class="swiper-wrapper">
        <div class="swiper-slide flex items-center overflow-hidden">
            <div class="slide-inner absolute start-0 top-0 w-full h-full slide-bg-image flex items-center bg-center;" style="background: url({bg2});">
                <div class="absolute inset-0 bg-black/70"></div>
                <div class="container relative md:mt-16">
                    <div class="grid grid-cols-1">
                        <div class="text-center">
                            <h1 class="font-bold text-white lg:leading-normal leading-normal text-4xl lg:text-5xl mb-5">Unlock Your Potential <br> with Online Learning</h1>
                            <p class="text-white/70 text-lg max-w-xl mx-auto">Launch your campaign and benefit from our expertise on designing and managing conversion centered Tailwind CSS v3.x html page.</p>
                            
                            <div class="mt-6">
                                <a href="#!" class="h-12 px-6 tracking-wide inline-flex items-center justify-center font-medium rounded-md bg-violet-600 text-white">Contact Us <i class="mdi mdi-arrow-right align-middle ms-1"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div> 

        <div class="swiper-slide flex items-center overflow-hidden">
            <div class="slide-inner absolute start-0 top-0 w-full h-full slide-bg-image flex items-center bg-center;" style="background: url({bg3});">
                <div class="absolute inset-0 bg-black/70"></div>
                <div class="container relative md:mt-16">
                    <div class="grid grid-cols-1">
                        <div class="text-center">
                            <h1 class="font-bold text-white lg:leading-normal leading-normal text-4xl lg:text-5xl mb-5">Find the Perfect Course <br> for Your Carrier Goals</h1>
                            <p class="text-white/70 text-lg max-w-xl mx-auto">Launch your campaign and benefit from our expertise on designing and managing conversion centered Tailwind CSS v3.x html page.</p>
                            
                            <div class="mt-6">
                                <a href="#!" class="h-12 px-6 tracking-wide inline-flex items-center justify-center font-medium rounded-md bg-violet-600 text-white">Get Started <i class="mdi mdi-arrow-right align-middle ms-1"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="swiper-slide flex items-center overflow-hidden">
            <div class="slide-inner absolute start-0 top-0 w-full h-full slide-bg-image flex items-center bg-center;" style="background: url({bg4});">
                <div class="absolute inset-0 bg-black/70"></div>
                <div class="container relative md:mt-16">
                    <div class="grid grid-cols-1">
                        <div class="text-center">
                            <h1 class="font-bold text-white lg:leading-normal leading-normal text-4xl lg:text-5xl mb-5">Welcome to Your Online <br> Learning Journey</h1>
                            <p class="text-white/70 text-lg max-w-xl mx-auto">Launch your campaign and benefit from our expertise on designing and managing conversion centered Tailwind CSS v3.x html page.</p>
                            
                            <div class="mt-6">
                                <a href="#!" class="h-12 px-6 tracking-wide inline-flex items-center justify-center font-medium rounded-md bg-violet-600 text-white">Get Started <i class="mdi mdi-arrow-right align-middle ms-1"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div> 
    </div>

    <div class="swiper-button-next bg-transparent size-[35px] leading-[35px] -mt-[30px] bg-none border border-solid border-white/50 text-white hover:bg-indigo-600 hover:border-indigo-600 rounded-full text-center"></div>
    <div class="swiper-button-prev bg-transparent size-[35px] leading-[35px] -mt-[30px] bg-none border border-solid border-white/50 text-white hover:bg-indigo-600 hover:border-indigo-600 rounded-full text-center"></div>        
</section>

<div class="container relative -mt-12 z-1">
    <div class="flex justify-center">
        <div class="lg:w-3/4 md:w-11/12 p-6 bg-white dark:bg-slate-900 rounded-xl shadow shadow-slate-100 dark:shadow-slate-800">
            <form class="relative mx-auto">
                <input type="text" id="searchCourse" name="name" class="pt-4 pe-40 pb-4 ps-6 w-full h-[50px] outline-none text-black dark:text-white rounded-full bg-white/70 dark:bg-slate-900/70 border border-slate-100 dark:border-slate-800" placeholder="Search...">
                <button type="submit" class="h-12 px-6 tracking-wide items-center justify-center font-medium bg-violet-600 text-white rounded-full absolute top-[1px] end-[1px]">Search Now</button>
            </form>
        </div>
    </div>
</div>

<section class="relative lg:py-24 py-16">
    <div class="container relative">
        <About/>
    </div>

    <div class="container relative lg:mt-24 mt-16">
        <div class="grid grid-cols-1 pb-6 text-center">
            <h4 class="mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">Discover Powerful Features</h4>
            <p class="text-slate-400 max-w-xl mx-auto">Discover a world of knowledge and opportunities with our online education platform pursue a new career.</p>
        </div>

        <Feature/>
    </div>

    <div class="container relative lg:mt-24 mt-16">
        <div class="grid grid-cols-1 pb-6 text-center">
            <h4 class="mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">Explore Our Best Courses</h4>
            
            <p class="text-slate-400 max-w-xl mx-auto">Discover a world of knowledge and opportunities with our online education platform pursue a new career.</p>
        </div>

        <ListCourses data={coursesData.slice(0,8)} grid="grid lg:grid-cols-2 mt-6 gap-6"/>

        <div class="grid md:grid-cols-12 grid-cols-1 mt-6">
            <div class="md:col-span-12 text-center">
                <Link to="/list" class="text-slate-400 hover:text-violet-600 duration-500 ease-in-out">See More Courses <i class="mdi mdi-arrow-right align-middle"></i></Link>
            </div>
        </div>
    </div>
</section>

<Cta/>

<section class="relative lg:py-24 py-16">
    <div class="container relative">
        <div class="grid grid-cols-1 pb-6 text-center">
            <h4 class="mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">Expert Instructors</h4>

            <p class="text-slate-400 max-w-xl mx-auto">Discover a world of knowledge and opportunities with our online education platform pursue a new career.</p>
        </div>

        <Team/>
    </div>

    <div class="container relative lg:mt-24 mt-16">
        <div class="grid grid-cols-1 pb-8 text-center">
            <h3 class="mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold">What Our Students Say ?</h3>

            <p class="text-slate-400 max-w-xl mx-auto">Discover a world of knowledge and opportunities with our online education platform pursue a new career.</p>
        </div>

        <Client/>
    </div>

    <div class="container relative lg:mt-24 mt-16">
        <GetInTouch/>
    </div>
</section>

<Footer/>