<!-- Hvad skal der ske:
Forside med login / sign up
 kort forklaring af side 
-->

<script>
    // JavaScript here
    import NavBar from "../components/NavBar.svelte";
    import Button from "../components/Button.svelte";

    import Login from "./login.svelte";
    let page = $state(location.hash);

    function signup() {}
</script>

<!-- HTML HERE -->
<NavBar />

<div class="purple-bg">
    {#if page === "#login"}
        <Login />
    {:else if page === "#signup"}
        <!-- <Signup /> -->
    {:else}
        <Button onclick={() => (location.hash = "login")}>Log in</Button>
        <Button onclick={() => (location.hash = "signup")}>Sign up</Button>
    {/if}
</div>
