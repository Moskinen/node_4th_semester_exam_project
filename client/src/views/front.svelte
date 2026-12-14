<script>
    import { Router, Route, navigate } from "svelte-routing"
    import NavBar from "../components/NavBar.svelte"
    import Button from "../components/Button.svelte"
    import { auth } from "../components/Auth.svelte"
</script>


<NavBar />

<div class="purple-bg">
    {#if !auth.loggedIn}
        <Button onclick={() => navigate("/login")}>Log in</Button>
        <Button onclick={() => navigate("/signup")}>Sign up</Button>
    {:else}
        <Button onclick={() => navigate("/room")}>Create game</Button>
        <Button onclick={() => navigate("/joinGame")}>Join game</Button>
    {/if}
</div>
