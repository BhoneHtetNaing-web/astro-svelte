<script lang="ts">
    import { cart } from '../../stores/cartStore';

    export let product;
</script>

<div class="border rounded-lg p-4 shadow bg-white">
    <img src={product.image} class="h-40 w-full object-cover" />
    <h4 class="mt-2 font-semibold">{product.name}</h4>
    <p class="text-gray-500">${product.price}</p>

    <button class="mt-2 bg-black text-white px-4 py-2 rounded"
    on:click={() => cart.add(product)}
    >Add to Cart</button>
</div>