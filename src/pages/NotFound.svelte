<script>
  import { push } from "svelte-spa-router";
</script>

<div class="min-h-screen flex items-center justify-center bg-white p-6">
  <div class="text-center animate-fade-in-up">
    <h1
      class="text-[12rem] lg:text-[18rem] font-black leading-none tracking-tighter text-slate-100 select-none"
    >
      404
    </h1>
    <div class="relative -mt-20 lg:-mt-32">
      <h2
        class="text-4xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight"
      >
        Pixel Lost.
      </h2>
      <p
        class="text-xl text-slate-500 font-medium mb-12 max-w-md mx-auto leading-relaxed"
      >
        The page you're looking for has drifted into deep space. Let's get you
        back to mission control.
      </p>
      <button
        on:click={() => push("/")}
        class="btn btn-primary px-12 py-5 text-lg"
      >
        Back to Safety
      </button>
    </div>
  </div>
</div>
