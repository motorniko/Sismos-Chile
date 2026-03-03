<template>
  <div class="sismos-container">
    <h2>Sismos Recientes</h2>

    <div v-if="loading" class="loading">Cargando sismos...</div>
    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="!loading && sismos.length" class="grid">
      <div v-for="(sismo, i) in sismos" :key="i" class="card">
        
        <div class="card-header">
          <span class="magnitud">
            M {{ sismo.Magnitud }}
          </span>
          <span class="fecha">
            {{ sismo.Fecha }}
          </span>
        </div>

        <div class="card-body">
          <p class="ubicacion">
            {{ sismo.RefGeografica }}
          </p>
          <p class="profundidad">
            Profundidad: {{ sismo.Profundidad }} km
          </p>
        </div>

      </div>
    </div>

    <p v-if="!loading && !sismos.length">
      No hay sismos disponibles.
    </p>
  </div>
</template>

<script>
import { fetchSismos } from "@/services/sismosServices";

export default {
  name: "SismosList",
  data() {
    return {
      sismos: [],
      loading: false,
      error: null,
    };
  },
  async mounted() {
    this.loading = true;
    try {
      this.sismos = await fetchSismos();
    } catch (e) {
      this.error = "No se pudieron cargar los sismos.";
    } finally {
      this.loading = false;
    }
  },
};
</script>

<style scoped>

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 18px; /* menos espacio entre cards */
}

.card {
  background: #1f2937;
  border-radius: 14px;
  padding: 20px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.6);
  transition: all 0.3s ease;
  border: 1px solid #2d3748;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 0 25px rgba(59, 130, 246, 0.4);
  border-color: #3b82f6;
}

.card-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
}

.magnitud {
  padding: 6px 12px;
  border-radius: 8px;
  font-weight: bold;
  font-size: 0.9rem;
}

.magnitud.baja {
  background: #1e3a8a;
  color: #93c5fd;
}

.magnitud.media {
  background: #3730a3;
  color: #c4b5fd;
}

.magnitud.alta {
  background: #7f1d1d;
  color: #fca5a5;
}

.fecha {
  font-size: 0.8rem;
  color: #9ca3af;
}

.ubicacion {
  font-weight: 500;
  margin-bottom: 10px;
  color: #e5e7eb;
}

.profundidad {
  font-size: 0.9rem;
  color: #9ca3af;
}

.loading {
  text-align: center;
  font-size: 1.2rem;
  color: #3b82f6;
}
</style>