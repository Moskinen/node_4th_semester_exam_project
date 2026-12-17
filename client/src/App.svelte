<script>
  import { Router, Route } from "svelte-routing"

  import Front from "./views/front.svelte"
  import Login from "./views/login.svelte"
  import Signup from "./views/signup.svelte"
  import JoinGame from "./views/joinGame.svelte";
  import Room from "./views/room.svelte"
</script>


<Router>
  <Route path="/"><Front/></Route>
  <Route path="/login"><Login/></Route>
  <Route path="/signup"><Signup/></Route>
  <Route path="/joinGame"><JoinGame/></Route>
  <Route path="/room/:code" let:params><Room code={params.code} /></Route>
</Router>