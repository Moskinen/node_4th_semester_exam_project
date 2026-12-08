<!-- Hvad skal der ske:
Forside med login / sign up
 kort forklaring af side 
-->

<script>
    // JavaScript here
    import NavBar from "../components/NavBar.svelte";
    import Button from "../components/Button.svelte";

    async function login(username, password) {
        const res = fetch('/auth/')
    }

    function signup() {}
</script>

<!-- HTML HERE -->
<NavBar />

<div class="purple-bg" >
    <Button onclick={login}>Login</Button>
    <Button onclick={signup}>Sign up</Button>
</div>
