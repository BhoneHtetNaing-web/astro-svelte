<script lang="ts">
    import { auth } from '../../lib/auth/authStore';
    let email = "";
    let password = "";

    const submit = async () => {
        await auth.login(email, password);
        window.location.href = "/";
    };
</script>

<div class="max-w-md mx-auto bg-white p-6 rounded">
    <input bind:value={email} placeholder="Email" class="input" />
    <input bind:value={password} type="password" placeholder="Password" />
    <button on:click={submit} class="btn-primary">Login</button>
</div>