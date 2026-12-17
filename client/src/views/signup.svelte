<script>
    // JavaScript here
    import NavBar from "../components/NavBar.svelte"
    import Button from "../components/Button.svelte"
    import { auth } from "../components/Auth.svelte"
    import { navigate } from "svelte-routing"

    let username = $state("")
    let password = $state("")

    async function signup(event) {
        event.preventDefault()

        try {
            const res = await fetch("/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            })

            if (!res.ok) {
                console.log(body.errorMessage)
                return
            }

            auth.loggedIn = true 
            navigate("/")    

        } catch {

        }
    }

</script>


<NavBar/>

 <form onsubmit={signup}>
    <input bind:value={username} placeholder="Username"/>
    <input bind:value={password} type="password" placeholder="Password"/>
    <Button type="submit">Sign up</Button>
 </form>


