<script>
    let file;
    export let orderId;

    const upload = async () => {
        const fd = new FormData();
        fd.append("image", file);
        fd.append("orderId", orderId);

        await fetch("/api/payment/upload", {
            method: "POST",
            body: fd,
        });

        alert("Payment uploaded. Waiting for verification.");
    };
</script>

<input type="file" on:change={(e) => file = e.target.files[0]} />
<button on:click={upload} class="btn-primary mt-2">
    Upload Screenshot
</button>