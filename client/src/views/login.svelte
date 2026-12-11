<script>
    // JavaScript here
    import NavBar from "../components/NavBar.svelte";
    import Button from "../components/Button.svelte";

    let username = $state("");
    let password = $state("");

    async function login() {
        try {
            const res = await fetch("/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            const body = await res.json();

            if (!res.ok) {
                console.log(body.errorMessage);
                return;
            }
        } catch (error) {
            console.log("Whomp whomp", error);
        }
    }
</script>

<!-- HTML HERE -->
<NavBar/>

 <form>
    <input bind:value={username} placeholder="Username"/>
    <input bind:value={password} placeholder="Password"/>
    <Button onclick={() => login}>Log in</Button>
 </form>
