<script>
  // JavaScript here
  import Front from "./views/front.svelte";
  import { Router, Route } from "svelte-routing"

  import Login from "./views/login.svelte"
  import Signup from "./views/signup.svelte"
</script>

<!-- HTML HERE -->


<Router>
  <Route path="/login"><Login/></Route>
  <Route path="/signup"><Signup/></Route>
</Router>

<Front />
