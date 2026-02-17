<template>
  <div class="h-100 d-flex flex-column status-column-container shadow-sm border rounded-lg bg-white position-relative overflow-hidden transition-all"
       :class="{'column-shrunk': isShrunk, 'column-expanded': isExpanded}"
       @click.stop="$emit('expand-request')">
    
    <!-- Header -->
    <div class="p-3 border-bottom d-flex align-items-center justify-content-between bg-white z-1 sticky-top flex-shrink-0">
      <h5 class="mb-0 fs-5 fw-bold d-flex align-items-center gap-2 text-truncate">
        <div class="rounded-circle p-2 d-flex align-items-center justify-content-center flex-shrink-0" :class="iconBgClass" style="width: 40px; height: 40px;">
             <i :class="iconClass" class="text-white fs-6"></i>
        </div>
        <span class="text-truncate title-text" v-show="!isShrunk">{{ title }}</span>
      </h5>
      <span class="badge rounded-pill bg-light text-dark border flex-shrink-0">{{ patients.length }}</span>
    </div>

    <!-- List Area -->
    <div class="flex-grow-1 overflow-auto p-3 custom-scrollbar list-area bg-light">
      
      <!-- Only show full list if not shrunk, or maybe show mini list? Requirement says "expand to show cards", implying shrunk might hide or compact them. 
           Let's hide content when shrunk to keep it clean and emphasize focus on expanded one. -->
      <!-- List -->
      <div v-if="!isShrunk" class="h-100 d-flex flex-column">
        <transition-group name="list" tag="div" class="row g-3">

        <!-- Empty State -->
        <div v-if="patients.length === 0" key="empty" class="col-12 text-center text-muted py-5 animate__animated animate__fadeIn">
          <div class="mb-3 opacity-25">
             <i :class="emptyIconClass" class="display-1"></i>
          </div>
          <p class="mb-0 fw-medium">{{ t('noPatients') }}</p>
        </div>

        <!-- Patients -->
        <div 
            v-for="patient in patients" 
            :key="patient.id"
            :class="isExpanded ? 'col-xl-4 col-lg-6 col-md-12' : 'col-12'"
        >
            <patient-card 
            :patient="patient"
            :status="status"
            @cancel="$emit('cancel', patient.id)"
            @move-to-waiting="$emit('move-to-waiting', patient.id)"
            @move-to-treatment="$emit('move-to-treatment', patient.id)"
            @complete="$emit('complete', patient.id)"
            @edit="$emit('edit', patient)"
            />
        </div>
        </transition-group>
      </div>
      
      <div v-if="isShrunk" class="h-100 d-flex align-items-center justify-content-center text-muted">
          <div class="text-center">
              <i :class="iconClass" class="fs-1 opacity-25 mb-2"></i>
              <small class="d-block">Click to expand</small>
          </div>
      </div>

    </div>
    
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import PatientCard from './PatientCard.vue'

const t = inject('t')

const props = defineProps({
  title: String,
  status: String, 
  patients: {
    type: Array,
    default: () => []
  },
  isExpanded: Boolean,
  isShrunk: Boolean
})

defineEmits(['cancel', 'move-to-waiting', 'move-to-treatment', 'complete', 'edit', 'expand-request'])

const iconClass = computed(() => {
  switch (props.status) {
    case 'upcoming': return 'bi bi-calendar-event'
    case 'waiting': return 'bi bi-clock-history' 
    case 'treating': return 'bi bi-heart-pulse'
    default: return 'bi bi-list'
  }
})

const iconBgClass = computed(() => {
    switch (props.status) {
        case 'upcoming': return 'bg-primary'
        case 'waiting': return 'bg-warning'
        case 'treating': return 'bg-success'
        default: return 'bg-secondary'
    }
})

const emptyIconClass = computed(() => {
    switch (props.status) {
        case 'upcoming': return 'bi bi-calendar-x'
        case 'waiting': return 'bi bi-person-slash'
        case 'treating': return 'bi bi-heart' // Empty heart?
        default: return 'bi bi-inbox'
    }
})
</script>

<style scoped>
.transition-all {
    transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: #f1f1f1; 
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #ccc; 
  border-radius: 3px;
}

/* Animations */
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 0.5s cubic-bezier(0.55, 0, 0.1, 1);
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(30px);
}

.list-leave-active {
  position: absolute;
}
</style>
