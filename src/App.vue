<template>
  <div class="app-container min-vh-100 d-flex flex-column" @click="resetLayout">
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark shadow-sm mb-4 app-header py-3">
      <div class="container-fluid px-4" dir="ltr">
        <a class="navbar-brand d-flex align-items-center fw-bold text-white" href="#">
          <i class="bi bi-person-hearts fs-4 me-2"></i>
          <span>{{ t('appTitle') }}</span>
        </a>
        
        <div class="ms-auto d-flex align-items-center gap-4">
          <!-- Theme Toggle -->
          <button class="btn btn-icon btn-link text-white" @click="toggleTheme" :title="isDarkMode ? 'Light Mode' : 'Dark Mode'">
             <i class="bi" :class="isDarkMode ? 'bi-sun-fill' : 'bi-moon-stars-fill'"></i>
          </button>

          <!-- Language Toggle -->
          <button class="btn btn-icon btn-link text-white fw-bold text-uppercase" @click="toggleLang" title="Switch Language">
             {{ locale === 'en' ? 'AR' : 'EN' }}
          </button>

          <div class="vr mx-2 bg-white opacity-25 d-none d-md-block"></div>

          <span class="text-white small d-none d-md-block fw-light">
             <i class="bi bi-clock me-1"></i> {{ currentTime }}
          </span>
          
          <button class="btn btn-header-action fw-bold shadow-sm rounded-pill px-4 ms-2 animate__animated animate__pulse animate__infinite" 
                  style="animation-duration: 2s;"
                  @click.stop="openNewBooking">
            <i class="bi bi-plus-lg me-1"></i> {{ t('newPatient') }}
          </button>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <div class="container-fluid px-4 flex-grow-1 pb-4 overflow-hidden d-flex flex-column">
      <div class="row g-4 flex-grow-1 h-100" style="min-height: 0;">
          
          <!-- Upcoming Patients -->
          <div class="col-transition h-100" 
               :class="getColumnClass('upcoming')"
               @click.stop="setExpandedColumn('upcoming')">
            <status-column 
                :title="t('nextAppointments')"
                status="upcoming" 
                :patients="upcomingPatients"
                @cancel="removePatient"
                @edit="editPatient"
                @move-to-waiting="movePatientToWaiting"
                :is-expanded="expandedColumn === 'upcoming'"
                :is-shrunk="expandedColumn && expandedColumn !== 'upcoming'"
                class="h-100 shadow-sm"
                @expand-request="setExpandedColumn('upcoming')"
            />
          </div>

          <!-- Waiting Room -->
          <div class="col-transition h-100" 
               :class="getColumnClass('waiting')"
               @click.stop="setExpandedColumn('waiting')">
            <status-column 
                :title="t('waitingArea')" 
                status="waiting" 
                :patients="waitingPatients"
                @move-to-treatment="moveToTreatment"
                @edit="editPatient"
                :is-expanded="expandedColumn === 'waiting'"
                :is-shrunk="expandedColumn && expandedColumn !== 'waiting'"
                class="h-100 shadow-sm"
                @expand-request="setExpandedColumn('waiting')"
            />
          </div>

          <!-- Treatment Room -->
          <div class="col-transition h-100" 
               :class="getColumnClass('treating')"
               @click.stop="setExpandedColumn('treating')">
            <status-column 
                :title="t('inTreatment')" 
                status="treating" 
                :patients="treatingPatients"
                @complete="completeTreatment"
                @edit="editPatient"
                :is-expanded="expandedColumn === 'treating'"
                :is-shrunk="expandedColumn && expandedColumn !== 'treating'"
                class="h-100 shadow-sm border-primary border-2" 
                @expand-request="setExpandedColumn('treating')"
            />
          </div>
          
      </div>
    </div>

    <!-- Modals -->
    <booking-form 
        :edit-data="editingPatient"
        @submit-data="handleFormSubmit" 
    />

    <confirmation-modal
        :title="confirmState.title"
        :message="confirmState.message"
        :action-type="confirmState.actionType"
        @confirm="handleConfirm"
    />
    
    <!-- Toast Notification (Simple Implementation) -->
    <div class="toast-container position-fixed bottom-0 end-0 p-3">
      <div id="liveToast" class="toast align-items-center text-white bg-success border-0" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="d-flex">
          <div class="toast-body">
            Action completed successfully!
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, provide } from 'vue'
import { useI18n } from 'vue-i18n'
import axios from 'axios'
import StatusColumn from './components/StatusColumn.vue'
import BookingForm from './components/BookingForm.vue'
import ConfirmationModal from './components/ConfirmationModal.vue'

// --- I18n Setup ---
const { t, locale } = useI18n()

const isDarkMode = ref(localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches))

const toggleTheme = () => {
    isDarkMode.value = !isDarkMode.value
}

const toggleLang = () => {
    locale.value = locale.value === 'en' ? 'ar' : 'en'
}

// Provide context to children
provide('t', t)
provide('currentLang', computed(() => locale.value))
provide('isDarkMode', isDarkMode)

// Apply side effects
watch(isDarkMode, (val) => {
    document.documentElement.setAttribute('data-theme', val ? 'dark' : 'light')
    localStorage.setItem('theme', val ? 'dark' : 'light')
}, { immediate: true })

watch(locale, (val) => {
    document.documentElement.setAttribute('dir', val === 'ar' ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', val)
    localStorage.setItem('lang', val)
}, { immediate: true })


// --- State ---
// Load from local storage or fetch from json
const patients = ref([])

onMounted(async () => {
    const savedPatients = localStorage.getItem('dentist_app_patients')
    if (savedPatients) {
        try {
            patients.value = JSON.parse(savedPatients)
        } catch (e) {
            console.error('Failed to parse saved patients', e)
            patients.value = []
        }
    } else {
        // Fetch default data
        try {
            const response = await axios.get('/data/patients.json')
            patients.value = response.data.map(p => ({
                ...p,
                // Map 'walk-in' to 'direct' for frontend logic
                type: p.type === 'walk-in' ? 'direct' : p.type
            }))
        } catch (error) {
            console.error('Failed to fetch patients data:', error)
            patients.value = []
        }
    }

    timer = setInterval(() => {
        currentTime.value = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }, 60000)
    
    // Initialize bootstrap global if needed
    if (typeof window !== 'undefined' && !window.bootstrap) {
        import('bootstrap/dist/js/bootstrap.bundle.min.js').then(bs => {
            window.bootstrap = bs
        })
    }
})

// Watch patients to save
watch(patients, (newVal) => {
    localStorage.setItem('dentist_app_patients', JSON.stringify(newVal))
}, { deep: true })


const currentTime = ref(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
let timer

const expandedColumn = ref(null)
const editingPatient = ref(null)

const confirmState = ref({
    title: '',
    message: '',
    actionType: '',
    payload: null,
    callback: null
})

// --- Computed ---
const upcomingPatients = computed(() => patients.value.filter(p => p.status === 'upcoming'))
const waitingPatients = computed(() => patients.value.filter(p => p.status === 'waiting'))
const treatingPatients = computed(() => patients.value.filter(p => p.status === 'treating'))

// --- Logic ---
const setExpandedColumn = (col) => {
    expandedColumn.value = col
}

const resetLayout = () => {
    expandedColumn.value = null
}

const getColumnClass = (colName) => {
    if (!expandedColumn.value) return 'col-lg-4 col-md-4'
    if (expandedColumn.value === colName) return 'col-lg-8 col-md-8' 
    return 'col-lg-2 col-md-2'
}

const openNewBooking = () => {
    editingPatient.value = null
    const modalEl = document.getElementById('bookingModal')
    if(window.bootstrap && modalEl) {
        const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl)
        modal.show()
    }
}

const editPatient = (patient) => {
    editingPatient.value = { ...patient } // Clone to avoid direct mutation
    const modalEl = document.getElementById('bookingModal')
    if(window.bootstrap && modalEl) {
        const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl)
        modal.show()
    }
}

// --- Actions with Confirmation Logic ---
const showConfirmation = (title, message, actionType, payload, callback) => {
    confirmState.value = { title, message, actionType, payload, callback }
    const modalEl = document.getElementById('confirmationModal')
    if(window.bootstrap && modalEl) {
        const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl)
        modal.show()
    }
}

const handleConfirm = () => {
    if (confirmState.value.callback) {
        confirmState.value.callback(confirmState.value.payload)
    }
}

const handleFormSubmit = (formData) => {
    if (formData.id) {
        // Edit Mode - Ask for confirmation
        showConfirmation(
            t('confirmUpdateTitle'),
            t('confirmUpdateMsg'),
            'edit',
            formData,
            (data) => {
                const index = patients.value.findIndex(p => p.id === data.id)
                if (index !== -1) {
                    const oldStatus = patients.value[index].status 
                    patients.value[index] = {
                        ...patients.value[index], 
                        name: data.name,
                        phone: data.phone,
                        bloodType: data.bloodType,
                        type: data.bookingType === 'walk-in' ? 'direct' : data.bookingType, 
                        date: data.date,
                        time: data.time,
                        status: oldStatus 
                    }
                    showToast(t('toastUpdate'))
                }
                editingPatient.value = null
            }
        )
    } else {
        // Add Mode - Direct add
        const newPatient = {
            id: Date.now(),
            name: formData.name,
            phone: formData.phone,
            bloodType: formData.bloodType,
            type: formData.bookingType === 'walk-in' ? 'direct' : formData.bookingType, 
            date: formData.date,
            time: formData.time,
            status: 'upcoming'
        }
        
        if (newPatient.type === 'direct' || newPatient.type === 'emergency') {
            newPatient.status = 'waiting'
        }

        patients.value.push(newPatient)
        showToast(t('toastAdd'))
        editingPatient.value = null
    }
}

const removePatient = (id) => {
  showConfirmation(
      t('cancelReservationTitle'),
      t('cancelReservationMsg'),
      'delete',
      id,
      (pid) => {
          patients.value = patients.value.filter(p => p.id !== pid)
          showToast(t('toastCancel'))
      }
  )
}

const movePatientToWaiting = (id) => {
    const patient = patients.value.find(p => p.id === id)
    if (patient) {
        patient.status = 'waiting'
        showToast(`${patient.name} ${t('toastArrived')}`)
    }
}

const moveToTreatment = (id) => {
  const patient = patients.value.find(p => p.id === id)
  
  if (treatingPatients.value.length > 0) {
      showConfirmation(
          t('treatmentOccupiedTitle'),
          t('treatmentOccupiedMsg'),
          'warning',
          id,
          (pid) => {
              if (patient) {
                patient.status = 'treating'
                showToast(`${patient.name} ${t('toastStart')}`)
              }
          }
      )
      return; 
  }
  
  if (patient) {
    patient.status = 'treating'
    showToast(`${patient.name} ${t('toastStart')}`)
  }
}

const completeTreatment = (id) => {
    showConfirmation(
        t('finishTreatmentTitle'),
        t('finishTreatmentMsg'),
        'complete',
        id,
        (pid) => {
            patients.value = patients.value.filter(p => p.id !== pid)
            showToast(t('toastComplete'))
        }
    )
}

// --- Helpers ---
const showToast = (message) => {
    if (typeof window !== 'undefined' && window.bootstrap) {
        const toastEl = document.getElementById('liveToast')
        if (toastEl) {
            const toast = window.bootstrap.Toast.getOrCreateInstance(toastEl)
            toastEl.querySelector('.toast-body').textContent = message
            toast.show()
        }
    } else {
        console.log('Toast:', message)
    }
}

onMounted(() => {
    timer = setInterval(() => {
        currentTime.value = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }, 60000)
    
    // Initialize bootstrap global if needed for direct modal calls
    if (typeof window !== 'undefined' && !window.bootstrap) {
        import('bootstrap/dist/js/bootstrap.bundle.min.js').then(bs => {
            window.bootstrap = bs
        })
    }
})

onUnmounted(() => {
    clearInterval(timer)
})
</script>

<style scoped>
.navbar {
  background: var(--nav-bg) !important;
}

/* Smooth column transitions */
.col-transition {
    transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
}
</style>
