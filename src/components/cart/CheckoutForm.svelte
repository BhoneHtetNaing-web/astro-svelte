<script lang="ts">
    import { cart } from '../../stores/cartStore';

    const placeOrder = async () => {
        const res = await fetch("/api/checkout", {
            method: "POST",
            body: JSON.stringify({ items: $cart })
        });

        alert("Order Placed Successfully!");
        cart.clear();
    };
</script>

<button class="btn-primary" on:click={placeOrder}>
    Confirm Order
</button>