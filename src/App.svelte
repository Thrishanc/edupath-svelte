<script>
    import { Route, Router } from "svelte-routing";
    import IndexOne from "./pages/index/index-one.svelte";
    import IndexTwo from "./pages/index/index-two.svelte";
    import IndexThree from "./pages/index/index-three.svelte";
    import IndexFour from "./pages/index/index-four.svelte";
    import IndexFive from "./pages/index/index-five.svelte";
    import Grid from "./pages/courses/grid.svelte";
    import GridSidebar from "./pages/courses/grid-sidebar.svelte";
    import List from "./pages/courses/list.svelte";
    import ListSidebar from "./pages/courses/list-sidebar.svelte";
    import YoutubeListing from "./pages/courses/youtube-listing.svelte";
    import VideoListing from "./pages/courses/video-listing.svelte";
    import CourseDetail from "./pages/courses/course-detail.svelte";
  import CourseDetailTwo from "./pages/courses/course-detail-two.svelte";
  import Aboutus from "./pages/aboutus.svelte";
  import Features from "./pages/features.svelte";
  import Pricing from "./pages/pricing.svelte";
  import Instructors from "./pages/instructors.svelte";
  import Faqs from "./pages/faqs.svelte";
  import Login from "./pages/auth/login.svelte";
  import Signup from "./pages/auth/signup.svelte";
  import ForgotPassword from "./pages/auth/forgot-password.svelte";
  import Blogs from "./pages/blog/blogs.svelte";
  import BlogSidebar from "./pages/blog/blog-sidebar.svelte";
  import BlogDetail from "./pages/blog/blog-detail.svelte";
  import Comingsoon from "./pages/special/comingsoon.svelte";
  import Maintenance from "./pages/special/maintenance.svelte";
  import Error from "./pages/special/error.svelte";
  import Terms from "./pages/utility/terms.svelte";
  import Privacy from "./pages/utility/privacy.svelte";
  import Contactus from "./pages/contactus.svelte";
  import Switcher from "./components/switcher.svelte";

</script>

<main>
  <Router>
      <Route path='/' component={IndexOne}/>
      <Route path='/index-two' component={IndexTwo}/>
      <Route path='/index-three' component={IndexThree}/>
      <Route path='/index-four' component={IndexFour}/>
      <Route path='/index-five' component={IndexFive}/>
      <Route path='/grid' component={Grid}/>
      <Route path='/grid-sidebar' component={GridSidebar}/>
      <Route path='/list' component={List}/>
      <Route path='/list-sidebar' component={ListSidebar}/>
      <Route path='/youtube-listing' component={YoutubeListing}/>
      <Route path='/video-listing' component={VideoListing}/>
      <Route path='/course-detail' component={CourseDetail}/>
      <Route path='/course-detail/:id' component={CourseDetail}/>
      <Route path='/course-detail/:id' let:params>
        <CourseDetail id={params.id}/>
      </Route>
      <Route path='/course-detail-two' component={CourseDetailTwo}/>
      <Route path='/course-detail-two/:id' component={CourseDetailTwo}/>
      <Route path='/course-detail-two/:id' let:params>
        <CourseDetailTwo id={params.id}/>
      </Route>

      <Route path='/aboutus' component={Aboutus}/>
      <Route path='/features' component={Features}/>
      <Route path='/pricing' component={Pricing}/>
      <Route path='/instructors' component={Instructors}/>
      <Route path='/faqs' component={Faqs}/>
      <Route path='/login' component={Login}/>
      <Route path='/signup' component={Signup}/>
      <Route path='/forgot-password' component={ForgotPassword}/>
      <Route path='/blogs' component={Blogs}/>
      <Route path='/blog-sidebar' component={BlogSidebar}/>
      <Route path='/blog-detail' component={BlogDetail}/>
      <Route path='/blog-detail/:id' component={BlogDetail}/>
      <Route path='/blog-detail/:id' let:params>
        <BlogDetail id={params.id}/>
      </Route>
      <Route path='/comingsoon' component={Comingsoon}/>
      <Route path='/maintenance' component={Maintenance}/>
      <Route path='/404' component={Error}/>
      <Route path='/terms' component={Terms}/>
      <Route path='/privacy' component={Privacy}/>
      <Route path='/contactus' component={Contactus}/>
  </Router>
  <Switcher/>
</main>
