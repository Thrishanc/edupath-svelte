<script>
// @ts-nocheck

    import { Link } from 'svelte-routing';
    import * as feather from 'feather-icons'
    import { onMount, onDestroy } from 'svelte';
    import logoDark from '../../assets/images/logo-dark.png'
    import logoLight from '../../assets/images/logo-light.png'
    import user from '../../assets/images/team/1.jpg'
    import demo1 from '../../assets/images/demos/1.png'
    import demo2 from '../../assets/images/demos/2.png'
    import demo3 from '../../assets/images/demos/3.png'
    import demo4 from '../../assets/images/demos/4.png'
    import demo5 from '../../assets/images/demos/5.png'

    export let navLight
    export let tagLine
    
    let current
    let toggle = false
    let searchMenu = false
    let cart = false
    let userAccount = false
    let scroll = false

    let openMenu

    const submenu = (item) => {
        openMenu = item
    }

    const handleScroll = () => {
        scroll = window.scrollY > 50;
    };


    onMount(() => {
        current = window.location.pathname;
        window.scrollTo({ top: 0, behavior: "smooth" })
        window.addEventListener('scroll', handleScroll);
        feather.replace()
    });

    onDestroy(() => {
        window.removeEventListener('scroll', handleScroll);
    });


    const toggleMenu = () =>{
        toggle = !toggle
    }

</script>

<nav id="topnav" class={`defaultscroll is-sticky ${scroll ? 'nav-sticky' : ''} ${tagLine ? 'tagline-height' : ''}`}>
    <div class="container relative">

        {#if navLight}
            <Link class="logo" to="/">
                <span class="inline-block dark:hidden">
                    <img src={logoDark} class="l-dark" height="24" alt=""/>
                    <img src={logoLight} class="l-light" height="24" alt=""/>
                </span>
                <img src={logoLight} height="24" class="hidden dark:inline-block" alt=""/>
            </Link>
        {:else}
            <Link class="logo" to="/">
                <img src={logoDark} class="inline-block dark:hidden" alt=""/>
                <img src={logoLight} class="hidden dark:inline-block" alt=""/>
            </Link>
        {/if}



        <div class="menu-extras">
            <div class="menu-item">
                <a href="#!" class={`navbar-toggle ${toggle ? 'open' : ''}`} id="isToggle" on:click={toggleMenu} aria-label="toggle">
                    <div class="lines">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </a>
            </div>
        </div>

        <ul class="buy-button list-none mb-0">
            <li class="inline-block relative">
                {#if navLight}
                    <button class="text-[20px]" on:click={searchMenu = !searchMenu} type="button" aria-label="search">
                        <i class="iconoir-search align-middle login-btn-primary"></i>
                        <i class="iconoir-search text-white align-middle login-btn-light"></i>
                    </button> 
                {:else}
                    <button class="text-[20px]" on:click={searchMenu = !searchMenu} type="button" aria-label="search">
                        <i class="iconoir-search align-middle"></i>
                    </button>      
                {/if}
                         

                <div class={`fixed w-full h-[100vh] top-0 left-0 flex justify-center ${searchMenu ? '' : 'hidden'}`} style="background-color: rgba(0, 0, 0, 0.5);">
                    <div id="" class="rounded-md shadow dark:shadow-gray-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white w-11/12 max-w-5xl mt-20 fixed">
                        <div class="relative w-full h-auto">
                            <form method="dialog" class="modal-backdrop">
                                <button class="size-5 rounded-md flex justify-center items-center absolute top-0 end-0 btn-ghost" aria-label="search" on:click={searchMenu = !searchMenu}><i data-feather="x" class="size-4"></i></button>
                            </form>
                            <div class="p-6 text-center">
                                <form class="relative">
                                    <i class="iconoir-search text-lg absolute top-2.5 end-0"></i>
                                    <input type="text" class="w-full py-2 px-3 bg-transparent focus:outline-none rounded-md pe-6 h-10" name="s" id="searchItem" placeholder="Search...">
                                </form>
                            </div>
                        </div>
                    </div>
                </div> 
            </li>

            <li class="dropdown inline-block relative mx-1">
                <button class="dropdown-toggle size-8 inline-flex items-center justify-center tracking-wide align-middle duration-500 text-base text-center rounded-full bg-violet-600 border border-violet-600 text-white" aria-label="cart" type="button" on:click={cart = !cart}>
                    <i data-feather="shopping-cart" class="size-4"></i>
                </button>
                <div class={`dropdown-menu absolute end-0 m-0 mt-4 z-10 w-60 rounded-md bg-white dark:bg-slate-900 shadow dark:shadow-gray-800 ${cart ? '' : 'hidden'}`}>
                    <ul class="py-3 text-start" aria-labelledby="dropdownDefault">
                        <li class="px-3">Your shopping cart is empty.</li>
                    </ul>
                </div>


            </li>

            <li class="dropdown inline-block relative">
                <button on:click={userAccount = !userAccount} class="dropdown-toggle items-center" type="button">
                    <span class="size-8 inline-flex items-center justify-center tracking-wide align-middle duration-500 text-base text-center rounded-full bg-violet-600 border border-violet-600 text-white"><img src={user} class="rounded-full size-[30px]" alt=""/></span>
                </button>
             
                <div class={`dropdown-menu absolute end-0 m-0 mt-4 z-10 w-44 rounded-md overflow-hidden bg-white dark:bg-slate-900 shadow dark:shadow-gray-700 ${userAccount ? '' : 'hidden'}`} >
                    <ul class="py-2 text-start">
                        <li>
                            <a href="#!" class="flex items-center font-medium py-2 px-4 dark:text-white/70 hover:text-violet-600 dark:hover:text-white"><i data-feather="user" class="size-4 me-2"></i>Profile</a>
                        </li>
                        <li>
                            <a href="#!" class="flex items-center font-medium py-2 px-4 dark:text-white/70 hover:text-violet-600 dark:hover:text-white"><i data-feather="settings" class="size-4 me-2"></i>Settings</a>
                        </li>
                        <li class="border-t border-gray-100 dark:border-gray-800 my-2"></li>
                        <li>
                            <a href="#!" class="flex items-center font-medium py-2 px-4 dark:text-white/70 hover:text-violet-600 dark:hover:text-white"><i data-feather="lock" class="size-4 me-2"></i>Lockscreen</a>
                        </li>
                        <li>
                            <a href="#!" class="flex items-center font-medium py-2 px-4 dark:text-white/70 hover:text-violet-600 dark:hover:text-white"><i data-feather="log-out" class="size-4 me-2"></i>Logout</a>
                        </li>
                    </ul>
                </div>
            </li>
        </ul>

        <div id="navigation" class={`${toggle ? 'block' : 'none'}`}>
            <ul class={`navigation-menu justify-start ${navLight ? 'nav-light' : ''}`}>
                <li class={`has-submenu parent-parent-menu-item ${['/', '/index-two', '/index-three', '/index-four', '/index-five'].includes(current) ? 'active' : ''}`}>
                    <a href="#!" on:click={() => submenu('/home-item')}>Home</a><span class="menu-arrow"></span>

                    <ul class={`submenu megamenu ${['/home-item'].includes(openMenu) ? 'open' : ''}`}>
                        <li>
                            <ul>
                                <li class={`${current === '/' ? 'active' : ''}`}>
                                    <Link to="/" class="sub-menu-item">
                                        <div class="min-[992px]:text-center">
                                            <span class="hidden min-[992px]:block"><img src={demo1} class="img-fluid rounded shadow-md" alt=""/></span>
                                            <span class="min-[992px]:mt-2 block">Hero One</span>
                                        </div>
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li>
                            <ul>
                                <li class={`${current === '/index-two' ? 'active' : ''}`}>
                                    <Link to="/index-two" class="sub-menu-item">
                                        <div class="min-[992px]:text-center">
                                            <span class="hidden min-[992px]:block"><img src={demo2} class="img-fluid rounded shadow-md" alt=""/></span>
                                            <span class="min-[992px]:mt-2 block">Hero Two</span>
                                        </div>
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li>
                            <ul>
                                <li class={`${current === '/index-three' ? 'active' : ''}`}>
                                    <Link to="/index-three" class="sub-menu-item">
                                        <div class="min-[992px]:text-center">
                                            <span class="hidden min-[992px]:block"><img src={demo3} class="img-fluid rounded shadow-md" alt=""/></span>
                                            <span class="min-[992px]:mt-2 block">Hero Three</span>
                                        </div>
                                    </Link>
                                </li>
                            </ul>
                        </li>
        
                        <li>
                            <ul>
                                <li class={`${current === '/index-four' ? 'active' : ''}`}>
                                    <Link to="/index-four" class="sub-menu-item">
                                        <div class="min-[992px]:text-center">
                                            <span class="hidden min-[992px]:block"><img src={demo4} class="img-fluid rounded shadow-md" alt=""/></span>
                                            <span class="min-[992px]:mt-2 block">Hero Four</span>
                                        </div>
                                    </Link>
                                </li>
                            </ul>
                        </li>
        
                        <li>
                            <ul>
                                <li class={`${current === '/index-five' ? 'active' : ''}`}>
                                    <Link to="/index-five" class="sub-menu-item">
                                        <div class="min-[992px]:text-center">
                                            <span class="hidden min-[992px]:block"><img src={demo5} class="img-fluid rounded shadow-md" alt=""/></span>
                                            <span class="min-[992px]:mt-2 block">Hero Five</span>
                                        </div>
                                    </Link>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </li>

                <li class={`has-submenu parent-parent-menu-item ${['/grid','/grid-sidebar','/list','/list-sidebar','/youtube-listing','/video-listing','/course-detail','/course-detail-two'].includes(current) ? 'active' : ''}`}>
                    <a href="#!" on:click={submenu(openMenu === '/courses-item' ? '' : '/courses-item')}>Courses</a><span class="menu-arrow"></span>
                    <ul class={`submenu ${['/courses-item','/grid-item','/list-item','/video-item','/detail-item'].includes(openMenu) ? 'open' : ''}`}>
                        <li class={`has-submenu parent-menu-item ${['/grid','/grid-sidebar'].includes(current) ? 'active' : ''}`}><a href="#!" on:click={submenu(openMenu === '/grid-item' ? '' : '/grid-item')}> Grid Courses </a><span class="submenu-arrow"></span>
                            <ul class={`submenu ${['/grid-item'].includes(openMenu) ? 'open' : ''}`}>
                                <li class={`${current === '/grid' ? 'active' : ''}`}><Link to="/grid" class="sub-menu-item">Grid Listing</Link></li>
                                <li class={`${current === '/grid-sidebar' ? 'active' : ''}`}><Link to="/grid-sidebar" class="sub-menu-item">Grid Sidebar </Link></li>
                            </ul> 
                        </li>
                        <li class="{`has-submenu parent-menu-item ${['/list','/list-sidebar'].includes(current) ? 'active' : ''}`}"><a href="#!" on:click={submenu(openMenu === '/list-item' ? '' : '/list-item')}> List Courses </a><span class="submenu-arrow"></span>
                            <ul class={`submenu ${['/list-item'].includes(openMenu) ? 'open' : ''}`}>
                                <li class={`${current === '/list' ? 'active' : ''}`}><Link to="/list" class="sub-menu-item">List Listing</Link></li>
                                <li class={`${current === '/list-sidebar' ? 'active' : ''}`}><Link to="/list-sidebar" class="sub-menu-item">List Sidebar </Link></li>
                            </ul>  
                        </li>
                        <li class={`has-submenu parent-menu-item ${['/youtube-listing','/video-listing'].includes(current) ? 'active' : ''}`} ><a href="#!" on:click={submenu(openMenu === '/video-item' ? '' : '/video-item')}> Video Courses </a><span class="submenu-arrow"></span>
                            <ul class={`submenu ${['/video-item'].includes(openMenu) ? 'open' : ''}`} >
                                <li class={`${current === '/youtube-listing' ? 'active' : ''}`}><Link to="/youtube-listing" class="sub-menu-item">Youtube Listing</Link></li>
                                <li class={`${current === '/video-listing' ? 'active' : ''}`}><Link to="/video-listing" class="sub-menu-item">Video Listing</Link></li>
                            </ul>  
                        </li>
                        <li class={`has-submenu parent-menu-item ${['/course-detail','/course-detail-two'].includes(current) ? 'active' : ''}`}><a href="#!" on:click={submenu(openMenu === '/detail-item' ? '' : '/detail-item')}> Courses Detail</a><span class="submenu-arrow"></span>
                            <ul class={`submenu ${['/detail-item'].includes(openMenu) ? 'open' : ''}`}>
                                <li class={`${current === '/course-detail' ? 'active' : ''}`}><Link to="/course-detail" class="sub-menu-item">Courses Detail</Link></li>
                                <li class={`${current === '/course-detail-two' ? 'active' : ''}`}><Link to="/course-detail-two" class="sub-menu-item">Courses Detail Two</Link></li>
                            </ul>  
                        </li>
                    </ul>
                </li>

                <li class="{`${current === '/aboutus' ? 'active' : ''}`}"><Link to="/aboutus" class="sub-menu-item">About Us</Link></li>

                <li class={`has-submenu parent-parent-menu-item ${['/features','/pricing','/instructors','/faqs','/blogs','/blog-sidebar','/blog-detail'].includes(current) ? 'active' : ''}`}>
                    <a href="#!" on:click={submenu(openMenu === '/page-item' ? '' : '/page-item')}>Pages</a><span class="menu-arrow"></span>
                    <ul class={`submenu ${['/page-item','/auth-item','/blog-item','/special-item'].includes(openMenu) ? 'open' : ''}`}>
                        <li class="{current === '/features' ? 'active' : ''}"><Link to="/features" class="sub-menu-item">Features</Link></li>
                        <li class="{current === '/pricing' ? 'active' : ''}"><Link to="/pricing" class="sub-menu-item">Pricing</Link></li>
                        <li class="{current === '/instructors' ? 'active' : ''}"><Link to="/instructors" class="sub-menu-item">Instructors</Link></li>
                        <li class="{current === '/faqs' ? 'active' : ''}"><Link to="/faqs" class="sub-menu-item">Faqs</Link></li>
                        <li class="has-submenu parent-menu-item"><a href="#!" on:click={submenu(openMenu === '/auth-item' ? '' : '/auth-item')}> Auth Pages </a><span class="submenu-arrow"></span>
                            <ul class="{`submenu ${['/auth-item'].includes(openMenu) ? 'open' : ''}`}">
                                <li class={`${current === '/login' ? 'active' : ''}`}><Link to="/login" class="sub-menu-item">Login</Link></li>
                                <li class={`${current === '/signup' ? 'active' : ''}`}><Link to="/signup" class="sub-menu-item">Signup</Link></li>
                                <li class={`${current === '/forgot-password' ? 'active' : ''}`}><Link to="/forgot-password" class="sub-menu-item">Reset Password</Link></li>
                            </ul>  
                        </li>
                        <li class="{`has-submenu parent-menu-item ${['/blogs','/blog-sidebar','/blog-detail'].includes(current) ? 'active' : ''}`}"><a href="#!" on:click={submenu(openMenu === '/blog-item' ? '' : '/blog-item')}> Blog </a><span class="submenu-arrow"></span>
                            <ul class={`submenu ${['/blog-item'].includes(openMenu) ? 'open' : ''}`}>
                                <li class={`${current === '/blogs' ? 'active' : ''}`}><Link to="/blogs" class="sub-menu-item"> Blogs</Link></li>
                                <li class={`${current === '/blog-sidebar' ? 'active' : ''}`}><Link to="/blog-sidebar" class="sub-menu-item"> Blog Sidebar</Link></li>
                                <li class={`${current === '/blog-detail' ? 'active' : ''}`}><Link to="/blog-detail" class="sub-menu-item"> Blog Detail</Link></li>
                            </ul> 
                        </li>
                        <li class="has-submenu parent-menu-item"><a href="#!" on:click={submenu(openMenu === '/special-item' ? '' : '/special-item')}> Special </a><span class="submenu-arrow"></span>
                            <ul class={`submenu ${['/special-item'].includes(openMenu) ? 'open' : ''}`}>
                                <li class={`${current === '/comingsoon' ? 'active' : ''}`}><Link to="/comingsoon" class="sub-menu-item">Comingsoon</Link></li>
                                <li class={`${current === '/maintenance' ? 'active' : ''}`}><Link to="/maintenance" class="sub-menu-item">Maintenance</Link></li>
                                <li class={`${current === '/404' ? 'active' : ''}`}><Link to="/404" class="sub-menu-item">404! Error</Link></li>
                            </ul>  
                        </li>
                    </ul>
                </li>
        
                <li class={`${current === '/contactus' ? 'active' : ''}`}><Link to="/contactus" class="sub-menu-item">Contact Us</Link></li>
            </ul>
        </div>
    </div>
</nav>