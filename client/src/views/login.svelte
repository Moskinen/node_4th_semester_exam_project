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

    function signup() {}
</script>

<!-- HTML HERE -->
<NavBar />

<div class="purple-bg">
    <Button onclick={login}>Login</Button>
</div>