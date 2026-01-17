<script>
  export let orders = [];

  const verify = async (id) => {
    await fetch("/api/admin/orders/verify", {
      method: "POST",
      body: JSON.stringify({ id }),
    });
    location.reload();
  };
</script>

{#each orders as order}
  <div class="card mb-4">
    <p>Order #{order.id}</p>
    <p>Status: {order.status}</p>

    {#if order.paymentImage}
      <img src={order.paymentImage} class="w-32" />
      <button on:click={() => verify(order.id)} class="btn-primary">
        Mark as PAID
      </button>
    {/if}
    
  </div>
{/each}
