<template>

  <div class="container">
    <div id="app">
      <h1>Sismos Chile</h1>
      <SismosList />
    </div>
  </div>
</template>

<script>
import SismosList from "./components/SismosList.vue";

export default {
  name: "App",
  components: {
    SismosList,
  },
};
</script>

<style>
body {
  margin: 0;
  font-family: "Segoe UI", Roboto, sans-serif;
  background: linear-gradient(135deg, #0a0f1a, #111827);
  color: #e5e7eb;
}


h1 {
  text-align: center;
  font-size: 2.4rem;
  margin-top: 30px;
  color: #3b82f6;
  letter-spacing: 1px;
  margin: 15px 0 25px 0; /* menos espacio arriba y abajo */
}

.container {
  width: 95%;
  margin: 0 auto;
  padding: 15px 10px;
}
</style>