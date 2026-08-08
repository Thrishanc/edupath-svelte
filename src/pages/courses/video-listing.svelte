<script>
// @ts-nocheck

  import Navbar from "../../components/navbar/navbar.svelte";
  import { Link } from "svelte-routing";
  import NewsLetter from "../../components/news-letter.svelte";
  import CourseSidebar from "../../components/course-sidebar.svelte";
  import { videoList } from "../../data/data";
  import Footer from "../../components/footer.svelte";

</script>

<Navbar/>

<section class="relative py-5 bg-slate-50 dark:bg-slate-800 mt-[74px]">
    <div class="container relative">
        <div class="grid md:grid-cols-12 grid-cols-1 gap-2 items-center">
            <div class="lg:col-span-5 md:col-span-4">
                <h3 class="text-2xl md:leading-normal leading-normal font-semibold">Courses</h3>
            </div>

            <div class="lg:col-span-7 md:col-span-8 md:text-end">
                <ul class="tracking-[0.5px] mb-0 inline-block">
                    <li class="inline-block text-slate-400 dark:text-white/60 duration-500 ease-in-out hover:text-violet-600 dark:hover:text-white"><Link to="/">Edupath</Link></li>
                    <li class="inline-block text-slate-500 dark:text-white/60 mx-0.5 ltr:rotate-0 rtl:rotate-180"><i class="iconoir-nav-arrow-right align-middle"></i></li>
                    <li class="inline-block text-slate-400 dark:text-white/60 duration-500 ease-in-out hover:text-violet-600 dark:hover:text-white"><a href="#!">Courses</a></li>
                    <li class="inline-block text-slate-500 dark:text-white/60 mx-0.5 ltr:rotate-0 rtl:rotate-180"><i class="iconoir-nav-arrow-right align-middle"></i></li>
                    <li class="inline-block text-violet-600 dark:text-white" aria-current="page">Video Listing Courses</li>
                </ul>
            </div>
        </div>
    </div>
</section>

<section class="relative py-12">
    <div class="container relative">
        <div class="grid lg:grid-cols-12 md:grid-cols-2 grid-cols-1 gap-6">
            <div class="lg:col-span-8 md:order-1 order-2">
                <div class="grid lg:grid-cols-2 grid-cols-1 gap-6">

                    {#each videoList as item}
                        <div class="group bg-white dark:bg-slate-900 rounded-md shadow-md hover:shadow-lg shadow-slate-100 dark:shadow-slate-800 transition duration-500">
                            <div class="p-3 pb-0 relative">
                                <!-- svelte-ignore a11y_media_has_caption -->
                                <video class="rounded-md" controls>
                                    <source src={item.video} type="video/mp4">
                                </video>
                                <div class="absolute start-6 top-6">
                                    <span class="bg-violet-600 text-white text-[12px] px-2.5 py-1 rounded-md h-4">{item.tag1}</span>
                                    <span class="bg-violet-600 text-white text-[12px] px-2.5 py-1 rounded-md h-4">{item.tag2}</span>
                                </div>

                                <div class="absolute -bottom-5 end-6">
                                    <span class="bg-violet-600 text-white size-10 flex items-center justify-center rounded-full shadow-md shadow-slate-100 dark:shadow-slate-800 font-semibold">$0</span>
                                </div>
                            </div>

                            <div class="p-6">
                                <div class="flex mb-3">
                                    <span class="text-slate-400 text-sm flex items-center"><i data-feather="book" class="text-slate-900 dark:text-white size-[14px] me-1"></i>{item.lessons} Lessons</span>
                                    <span class="text-slate-400 text-sm flex items-center ms-3"><i data-feather="users" class="text-slate-900 dark:text-white size-[14px] me-1"></i>{item.students} Students</span>
                                </div>

                                <a href="course-detail-two.html" class="text-lg hover:text-violet-600 font-medium">{item.title}</a>

                                <p class="text-slate-400 mt-2">{item.desc}</p>

                                <div class="flex justify-between mt-3">
                                    <span class="flex items-center"><img src={item.user} class="size-8 rounded-full shadow shadow-slate-100 dark:shadow-slate-800 me-2" alt=""> <a href="#!" class="hover:text-violet-600 font-medium"> {item.name}</a></span>
                                    <a href="#!" class="h-8 px-3 tracking-wide inline-flex items-center justify-center font-medium rounded-md bg-violet-600/10 hover:bg-violet-600 text-violet-600 hover:text-white text-sm">Explore <i class="mdi mdi-arrow-right align-middle ms-1"></i></a>
                                </div>
                            </div>
                        </div>
                    {/each}
                </div>

                <div class="grid md:grid-cols-12 grid-cols-1 mt-6">
                    <div class="md:col-span-12 text-center">
                        <nav>
                            <ul class="inline-flex items-center -space-x-px">
                                <li>
                                    <a href="#!" aria-label="btn" class="size-8 inline-flex justify-center items-center mx-1 rounded-full text-slate-400 bg-white dark:bg-slate-900 hover:text-white shadow-sm shadow-slate-100 dark:shadow-slate-800 hover:border-violet-600 dark:hover:border-violet-600 hover:bg-violet-600 dark:hover:bg-violet-600">
                                        <i class="mdi mdi-chevron-left text-[20px]"></i>
                                    </a>
                                </li>
                                <li>
                                    <a href="#!" class="size-8 inline-flex justify-center items-center mx-1 rounded-full text-slate-400 hover:text-white bg-white dark:bg-slate-900 shadow-sm shadow-slate-100 dark:shadow-slate-800 hover:border-violet-600 dark:hover:border-violet-600 hover:bg-violet-600 dark:hover:bg-violet-600">1</a>
                                </li>
                                <li>
                                    <a href="#!" class="size-8 inline-flex justify-center items-center mx-1 rounded-full text-slate-400 hover:text-white bg-white dark:bg-slate-900 shadow-sm shadow-slate-100 dark:shadow-slate-800 hover:border-violet-600 dark:hover:border-violet-600 hover:bg-violet-600 dark:hover:bg-violet-600">2</a>
                                </li>
                                <li>
                                    <a href="#!" aria-current="page" class="z-10 size-8 inline-flex justify-center items-center mx-1 rounded-full text-white bg-violet-600 shadow-sm shadow-slate-100 dark:shadow-slate-800">3</a>
                                </li>
                                <li>
                                    <a href="#!" class="size-8 inline-flex justify-center items-center mx-1 rounded-full text-slate-400 hover:text-white bg-white dark:bg-slate-900 shadow-sm shadow-slate-100 dark:shadow-slate-800 hover:border-violet-600 dark:hover:border-violet-600 hover:bg-violet-600 dark:hover:bg-violet-600">4</a>
                                </li>
                                <li>
                                    <a href="#!" aria-label="btn" class="size-8 inline-flex justify-center items-center mx-1 rounded-full text-slate-400 bg-white dark:bg-slate-900 hover:text-white shadow-sm shadow-slate-100 dark:shadow-slate-800 hover:border-violet-600 dark:hover:border-violet-600 hover:bg-violet-600 dark:hover:bg-violet-600">
                                        <i class="mdi mdi-chevron-right text-[20px]"></i>
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>

            <div class="lg:col-span-4 md:order-2 order-1">
                <CourseSidebar/>
            </div>
        </div>
    </div>

    <div class="container relative md:mt-24 mt-16">
        <NewsLetter/>
    </div>
</section>

<Footer/>