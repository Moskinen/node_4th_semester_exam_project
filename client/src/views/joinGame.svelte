<script>
    import { navigate } from "svelte-routing"
    import NavBar from "../components/NavBar.svelte"
    import Button from "../components/Button.svelte"

    let roomCode = $state("")
    let error = $state("")

    function joinRoom() {
        const code = roomCode.trim().toUpperCase()

        if (code.length === 0) {
            error = "Please enter a room code"
            return
        }

        error = ""
        navigate(`/room/${code}`)
    }
</script>

<NavBar />

<div class="purple-bg">
    <h1>Join game</h1>

    <input
        type="text"
        placeholder="Enter room code"
        maxlength="6"
        bind:value={roomCode}
        onkeydown={(e) => e.key === "Enter" && joinRoom()}
    />

    {#if error}
        <p class="error">{error}</p>
    {/if}

    <Button onclick={joinRoom}>Join</Button>
</div>