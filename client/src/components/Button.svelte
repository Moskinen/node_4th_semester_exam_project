<script>
    let { variant = "primary", children, class: className = "", ...rest } = $props();
</script>


<button class={["btn", variant, className]} {...rest}>
    {@render children()}
</button>


<style>
    .btn {
        font-family: nyt-franklin, Arial;
        font-size: 16px;
        font-weight: 600;
        padding: 1px 16px;
        width: 140px;
        height: 45px;
        display: flex;
        text-align: center;
        justify-content: center;
        align-items: center;
        max-width: 80vw;
        border-radius: 32px;
        line-height: 1.5em;
        cursor: pointer;
        border: 1px solid;
        background-color: var(--bg-page);
        color: var(--text);
    }

    .btn:hover {
        color: #FFF;
        background-color: #000;
        border: none;
    }

    /*
    .primary {
    }
    */

    .nav-btn {
        font-size: 14px;
        border-radius: 4px;
    }
</style>
