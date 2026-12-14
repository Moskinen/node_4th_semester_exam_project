<script>
  import { Router, Route } from "svelte-routing"

  import Front from "./views/front.svelte"
  import Login from "./views/login.svelte"
  import Signup from "./views/signup.svelte"
</script>


<Router>
  <Route path="/"><Front/></Route>
  <Route path="/login"><Login/></Route>
  <Route path="/signup"><Signup/></Route>
</Router>