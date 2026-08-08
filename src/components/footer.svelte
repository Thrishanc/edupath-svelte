<script>
// @ts-nocheck

    import {Link} from 'svelte-routing'
    import { footerLink1, footerLink2, footerSocial } from '../data/data';
    import logo from '../assets/images/logo-light.png'
    import app from '../assets/images/app.png'
    import play from '../assets/images/play.png'

    let year = new Date().getFullYear()

</script>

<footer class="relative bg-slate-900 dark:bg-slate-800">
    <div class="container relative">
        <div class="grid grid-cols-1">
            <div class="relative py-16">
                <div class="relative w-full">
                    <div class="grid md:grid-cols-12 grid-cols-1 gap-6">
                        <div class="lg:col-span-4 md:col-span-12">
                            <Link to="#" class="text-[22px] focus:outline-none">
                                <img src={logo} alt="">
                            </Link>
                            <p class="mt-6 text-gray-300">Discover a world of knowledge and opportunities with our online education platform pursue a new career.</p>

                            <div class="flex mt-6">
                                <i class="iconoir-map-pin align-middle text-2xl text-violet-600 me-2"></i>
                                <div class="">
                                    <h6 class="text-gray-300">C/54 Northwest Freeway, <br> Houston, USA 485</h6>
                                </div>
                            </div>
                    
                            <div class="flex mt-4">
                                <i class="iconoir-phone align-middle text-2xl text-violet-600 me-2"></i>
                                <div class="">
                                    <Link to="tel:+152534-468-854" class="text-gray-300 hover:text-gray-400 duration-500 ease-in-out">+152 534-468-854</Link>
                                </div>
                            </div>
                        </div>
                
                        <div class="lg:col-span-2 md:col-span-3">
                            <h5 class="tracking-[1px] text-gray-100 font-semibold text-lg">Usefull Links</h5>

                            <ul class="list-none footer-list mt-6">
                                {#each footerLink1 as item}
                                     <li class="mt-[10px] first:mt-0"><i class="iconoir-nav-arrow-right text-gray-400 align-middle me-1"></i><Link to="" on:click={event.preventDefault()} class="text-gray-300 hover:text-gray-400 duration-500 ease-in-out">{item}</Link></li>
                                {/each}
                            </ul>
                        </div>
                
                        <div class="lg:col-span-2 md:col-span-3">
                            <h5 class="tracking-[1px] text-gray-100 font-semibold text-lg">Our Institute</h5>

                            <ul class="list-none footer-list mt-6">
                                {#each footerLink2 as item}
                                    <li class="mt-[10px] first:mt-0"><i class="iconoir-nav-arrow-right text-gray-400 align-middle me-1"></i><Link to="" on:click={event.preventDefault()} class="text-gray-300 hover:text-gray-400 duration-500 ease-in-out">{item}</Link></li>
                                {/each}
                            </ul>
                        </div>

                        <div class="lg:col-span-4 md:col-span-6">
                            <h5 class="tracking-[1px] text-gray-100 font-semibold text-lg">Get In Touch</h5>
                    
                            <div class="mt-6">
                                <Link to="" on:click={event.preventDefault()}><img src={app} class="h-12 inline-block mb-1" alt=""></Link>
                                <Link to="" on:click={event.preventDefault()}><img src={play} class="h-12 inline-block mb-1" alt=""></Link>
                            </div>

                            <ul class="list-none mt-4">
                                {#each footerSocial as item}
                                     <li class="inline mx-[2px]"><a href={item.link} aria-label="btn" target="_blank" class="size-7 inline-flex justify-center items-center text-gray-400 hover:text-white border border-gray-800 dark:border-gray-700 rounded-md hover:border-violet-600 dark:hover:border-violet-600 hover:bg-violet-600 dark:hover:bg-violet-600"><i class={item.icon}></i></a></li>
                                {/each}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="py-[30px] px-0 border-t border-gray-800 dark:border-gray-700">
        <div class="container relative text-center">
            <div class="grid md:grid-cols-2 items-center gap-6">
                <div class="md:text-start text-center">
                    <p class="mb-0 text-gray-300">© {year} Edupath. Design & Develop with <i class="mdi mdi-heart text-red-600"></i> by <a href="https://shreethemes.in/" target="_blank" class="text-reset">Shreethemes</a>.</p>
                </div>

                <ul class="list-disc footer-list md:text-end text-center space-x-3">
                    <li class="inline-block"><i class="mdi mdi-circle-medium text-gray-400"></i> <Link to="/terms" class="text-gray-300 hover:text-gray-400 duration-500 ease-in-out">Terms</Link></li>
                    <li class="inline-block mt-[10px] md:mt-0"><i class="mdi mdi-circle-medium text-gray-400"></i> <Link to="/privacy" class="text-gray-300 hover:text-gray-400 duration-500 ease-in-out">Privacy</Link></li>
                    <li class="inline-block mt-[10px] md:mt-0"><i class="mdi mdi-circle-medium text-gray-400"></i> <Link to="/login" class="text-gray-300 hover:text-gray-400 duration-500 ease-in-out">Login</Link></li>
                </ul>
            </div>
        </div>
    </div>
</footer>