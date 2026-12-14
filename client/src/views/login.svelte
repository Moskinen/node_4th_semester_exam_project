<script>
    // JavaScript here
    import NavBar from "../components/NavBar.svelte"
    import Button from "../components/Button.svelte"
    import { navigate } from "svelte-routing"
    import { auth } from "../components/Auth.svelte";

    let username = $state("")
    let password = $state("")

    async function login(event) {
        event.preventDefault()

        try {
            const res = await fetch("/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            })

            const body = await res.json()

            if (!res.ok) {
                console.log(body.errorMessage)
                return
            }
                
            auth.loggedIn = true 
            navigate("/")

        } catch (error) {
            console.log("Whomp whomp", error)
        }
    }
</script>

<!-- HTML HERE -->
<NavBar/>

 <form onsubmit={login}>
    <input bind:value={username} placeholder="Username"/>
    <input bind:value={password} type="password" placeholder="Password"/>
    <Button type="submit">Log in</Button>
 </form>
