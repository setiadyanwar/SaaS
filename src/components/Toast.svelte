<script>
  import { onMount } from "svelte";
  export let show = false;
  export let message = "";
  export let type = "info"; // info, success, error

  let timeout;

  $: if (show) {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => {
      show = false;
    }, 4000);
  }

  const styles = {
    info: "bg-blue-600 text-white shadow-blue-500/20",
    success: "bg-emerald-600 text-white shadow-emerald-500/20",
    error: "bg-rose-600 text-white shadow-rose-500/20",
  };

  const icons = {
    info: "fa-info-circle",
    success: "fa-check-circle",
    error: "fa-exclamation-triangle",
  };
</script>

{#if show}
  <div
    class="fixed bottom-8 left-1/2 -translate-x-1/2 z-[300] animate-fade-in-up"
  >
    <div
      class="flex items-center gap-4 px-6 py-4 rounded-2xl {styles[
        type
      ]} shadow-2xl min-w-[320px]"
    >
      <div
        class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"
      >
        <i class="fas {icons[type]}"></i>
      </div>
      <div>
        <p class="text-xs font-black uppercase tracking-widest opacity-80">
          {type}
        </p>
        <p class="text-sm font-bold tracking-tight">{message}</p>
      </div>
      <button
        on:click={() => (show = false)}
        class="ml-auto text-white/60 hover:text-white"
      >
        <i class="fas fa-times"></i>
      </button>
    </div>
  </div>
{/if}
