<script>
    // JavaScript here
    import { Router, Route, navigate } from "svelte-routing"
    import NavBar from "../components/NavBar.svelte"
    import Button from "../components/Button.svelte"

</script>

<!-- HTML HERE -->
<NavBar />



<div class="purple-bg">
    <Button onclick={() => navigate("/login")}>Log in</Button>
    <Button onclick={() => navigate("/signup")}>Sign up</Button>
</div>
