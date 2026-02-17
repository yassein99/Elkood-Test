<template>
  <div class="card mb-3 patient-card border-0 shadow-sm animate__animated animate__fadeInUp">
    <!-- Status Indicator Strip -->
    <div 
      class="status-indicator position-absolute top-0 start-0 bottom-0"
      :class="statusColorClass"
      style="width: 5px; border-top-left-radius: 0.75rem; border-bottom-left-radius: 0.75rem;"
    ></div>
    
    <div class="card-body position-relative">
      <!-- Edit Button (Absolute Top Right) -->
      <button 
            class="btn btn-sm btn-link text-decoration-none text-muted position-absolute top-0 end-0 mt-2 me-2 p-1"
            @click.stop="$emit('edit', patient)" 
            :title="t('edit')"
            style="z-index: 5;"
        >
            <i class="bi bi-pencil-square fs-6"></i>
      </button>

      <div class="d-flex justify-content-between align-items-center mb-2 pe-4">
        <h5 class="card-title fw-bold mb-0 text-truncate" style="max-width: 80%;">{{ patient.name }}</h5>
        <span class="badge rounded-pill bg-light text-dark border border-1" :class="typeBadgeClass">
          {{ patientTypeLabel }}
        </span>
      </div>
      
      <p class="text-muted small mb-3">
        <i class="bi bi-telephone me-1"></i>{{ patient.phone }}
      </p>

      <div class="row g-2 text-start patient-meta px-1">
        <div class="col-4">
          <small class="text-secondary d-block text-uppercase fw-bold" style="font-size: 0.65rem;">{{ t('time') }}</small>
          <span class="fw-medium text-dark"><i class="bi bi-clock me-1 text-primary"></i>{{ patient.time }}</span>
        </div>
        <div class="col-4">
          <small class="text-secondary d-block text-uppercase fw-bold" style="font-size: 0.65rem;">{{ t('bloodType') }}</small>
          <span class="fw-medium text-dark">{{ patient.bloodType }}</span>
        </div>
        <div class="col-4">
          <small class="text-secondary d-block text-uppercase fw-bold" style="font-size: 0.65rem;">{{ t('date') }}</small>
          <span class="fw-medium text-dark" style="font-size: 0.8rem">{{ formatDate(patient.date) }}</span>
        </div>
      </div>

      <!-- Action Area -->
      <div class="patient-actions mt-3 pt-2 border-top d-flex flex-column gap-2">
        
        <button 
          v-if="status === 'upcoming'"
          class="btn btn-sm btn-primary btn-action w-100 justify-content-center animate__animated animate__fadeIn"
          @click.stop="$emit('move-to-waiting', patient.id)"
          :title="t('arrived')"
        >
           {{ t('arrived') }} <i class="bi" :class="currentLang === 'ar' ? 'bi-arrow-left-short' : 'bi-arrow-right-short'"></i>
        </button>

        <button 
          v-if="status === 'upcoming'"
          class="btn btn-sm btn-outline-danger btn-action w-100 justify-content-center d-flex align-items-center gap-1 animate__animated animate__fadeIn"
          @click.stop="$emit('cancel', patient.id)"
          :title="t('cancel')"
        >
          <i class="bi bi-x-lg"></i>
          <span>{{ t('cancel') }}</span>
        </button>

        <button 
          v-if="status === 'waiting'"
          class="btn btn-sm btn-success btn-action w-100 justify-content-center animate__animated animate__fadeIn"
          @click.stop="$emit('move-to-treatment', patient.id)"
        >
          {{ t('startTreatment') }} <i class="bi bi-heart-pulse-fill ms-1"></i>
        </button>

        <button 
          v-if="status === 'treating'"
          class="btn btn-sm btn-dark btn-action w-100 justify-content-center animate__animated animate__fadeIn"
          @click.stop="$emit('complete', patient.id)"
        >
          {{ t('finishSession') }} <i class="bi bi-check-circle-fill ms-1"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'

const t = inject('t')
const currentLang = inject('currentLang')

const props = defineProps({
  patient: Object,
  status: String // 'upcoming', 'waiting', 'treating'
})

defineEmits(['cancel', 'move-to-waiting', 'move-to-treatment', 'complete', 'edit'])

const statusColorClass = computed(() => {
  switch (props.patient.type) {
    case 'emergency': return 'bg-danger'
    case 'direct': return 'bg-primary' 
    default: return 'bg-warning' // scheduled
  }
})

const typeBadgeClass = computed(() => {
    switch (props.patient.type) {
        case 'emergency': return 'text-danger border-danger'
        case 'direct': return 'text-primary border-primary'
        default: return 'text-warning border-warning'
    }
})

const patientTypeLabel = computed(() => {
     switch (props.patient.type) {
        case 'emergency': return t('emergency');
        case 'direct': return t('walkIn');
        default: return t('scheduled');
    }
})

const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
</script>

<style scoped>
.patient-card {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}
.patient-card:hover { 
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
}
</style>
