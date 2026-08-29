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
  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
  <line x1="22" x2="22" y1="9" y2="15" />
  <circle cx="22" cy="18" r="1" fill="currentColor" />
</svg>
