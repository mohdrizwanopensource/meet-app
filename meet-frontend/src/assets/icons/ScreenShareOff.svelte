<script lang="ts">
  let { size = 20, class: className = "" } = $props<{ size?: number; class?: string }>();
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class={className}
>
  <line x1="2" x2="22" y1="2" y2="22" />
  <path d="M10 4h10a2 2 0 0 1 2 2v9" />
  <path d="M2 8v7a2 2 0 0 0 2 2h13" />
  <path d="M8 21h8" />
  <path d="M12 17v4" />
</svg>
