<script lang="ts">
  import type { Product } from "../../types/product";

  export let products: Product[] = [];
</script>

<ul>
  {#each products as product}
    <div>
      <h4>{product.title}</h4>
      <li>{product.name} - {product.price}</li>
      <p>{product.price}</p>
    </div>
  {/each}
</ul>
