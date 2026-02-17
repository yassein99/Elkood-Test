<template>
  <div class="modal fade" id="bookingModal" tabindex="-1" aria-labelledby="bookingModalLabel" aria-hidden="true" ref="modal" data-bs-backdrop="static">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content border-0 shadow-lg">
        <div class="modal-header" :class="isEditMode ? 'bg-warning text-dark' : 'bg-gradient-primary-header'">
          <h5 class="modal-title fw-bold" id="bookingModalLabel">
            <i :class="isEditMode ? 'bi-pencil-square' : 'bi-plus-circle'" class="me-2"></i>
            {{ isEditMode ? t('editRes') : t('newRes') }}
          </h5>
          <button type="button" class="btn-close" :class="{ 'btn-close-white': !isEditMode }" data-bs-dismiss="modal" aria-label="Close" @click="resetForm"></button>
        </div>
        
        <form @submit.prevent="confirmSubmit">
          <div class="modal-body p-4">
            <div class="row g-3">
              <!-- Name -->
              <div class="col-12">
                <label class="form-label text-muted small fw-bold text-uppercase">{{ t('patientName') }} <span class="text-danger">*</span></label>
                <div class="input-group input-group-lg has-validation">
                  <span class="input-group-text bg-light border-end-0" :class="{'border-danger': errors.name}"><i class="bi bi-person text-primary"></i></span>
                  <input type="text" v-model="form.name" class="form-control bg-light border-start-0" :class="{'is-invalid': errors.name, 'border-danger': errors.name}" placeholder="Ex: Ahmad Ali" @input="clearError('name')">
                  <div class="invalid-feedback ms-1">
                      {{ errors.name }}
                  </div>
                </div>
              </div>

              <!-- Phone -->
              <div class="col-12">
                <label class="form-label text-muted small fw-bold text-uppercase">{{ t('phone') }} <span class="text-danger">*</span></label>
                <div class="input-group input-group-lg has-validation">
                  <span class="input-group-text bg-light border-end-0" :class="{'border-danger': errors.phone}"><i class="bi bi-telephone text-primary"></i></span>
                  <input type="tel" v-model="form.phone" class="form-control bg-light border-start-0" :class="{'is-invalid': errors.phone, 'border-danger': errors.phone}" placeholder="09xxxxxxx" @input="clearError('phone')">
                   <div class="invalid-feedback ms-1">
                      {{ errors.phone }}
                  </div>
                </div>
              </div>

              <!-- Blood Type -->
              <div class="col-md-6">
                <label class="form-label text-muted small fw-bold text-uppercase">{{ t('bloodType') }} <span class="text-danger">*</span></label>
                <div class="input-group has-validation">
                  <span class="input-group-text bg-light border-end-0" :class="{'border-danger': errors.bloodType}"><i class="bi bi-droplet text-primary"></i></span>
                   <select v-model="form.bloodType" class="form-select bg-light border-start-0" :class="{'is-invalid': errors.bloodType, 'border-danger': errors.bloodType}" @change="clearError('bloodType')">
                    <option value="" disabled>{{ t('bloodType') }}...</option>
                    <option v-for="type in bloodTypes" :key="type" :value="type">{{ type }}</option>
                  </select>
                   <div class="invalid-feedback ms-1">
                      {{ errors.bloodType }}
                  </div>
                </div>
              </div>

              <!-- Reservation Type -->
              <div class="col-md-6">
                <label class="form-label text-muted small fw-bold text-uppercase">{{ t('type') }} <span class="text-danger">*</span></label>
                <div class="input-group has-validation">
                  <span class="input-group-text bg-light border-end-0" :class="{'border-danger': errors.bookingType}"><i class="bi bi-tag text-primary"></i></span>
                   <select v-model="form.bookingType" class="form-select bg-light border-start-0" :class="{'is-invalid': errors.bookingType, 'border-danger': errors.bookingType}" @change="clearError('bookingType')">
                    <option value="" disabled>{{ t('type') }}...</option>
                    <option value="scheduled">{{ t('scheduled') }}</option>
                    <option value="walk-in">{{ t('walkIn') }}</option>
                    <option value="emergency">{{ t('emergency') }}</option>
                  </select>
                   <div class="invalid-feedback ms-1">
                      {{ errors.bookingType }}
                  </div>
                </div>
              </div>

              <!-- Date -->
              <div class="col-md-6">
                <label class="form-label text-muted small fw-bold text-uppercase">{{ t('date') }} <span class="text-danger">*</span></label>
                 <div class="input-group has-validation">
                  <span class="input-group-text bg-light border-end-0" :class="{'border-danger': errors.date}"><i class="bi bi-calendar text-primary"></i></span>
                  <input type="date" v-model="form.date" class="form-control bg-light border-start-0" :class="{'is-invalid': errors.date, 'border-danger': errors.date}" :min="today" @input="clearError('date')">
                   <div class="invalid-feedback ms-1">
                      {{ errors.date }}
                  </div>
                </div>
              </div>

               <!-- Time -->
               <div class="col-md-6">
                <label class="form-label text-muted small fw-bold text-uppercase">{{ t('time') }} <span class="text-danger">*</span></label>
                 <div class="input-group has-validation">
                  <span class="input-group-text bg-light border-end-0" :class="{'border-danger': errors.time}"><i class="bi bi-clock text-primary"></i></span>
                  <input type="time" v-model="form.time" class="form-control bg-light border-start-0" :class="{'is-invalid': errors.time, 'border-danger': errors.time}" @input="clearError('time')">
                   <div class="invalid-feedback ms-1">
                      {{ errors.time }}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="modal-footer bg-light border-top-0">
            <button type="button" class="btn btn-link text-decoration-none text-muted" data-bs-dismiss="modal" @click="resetForm">{{ t('close') }}</button>
            <button type="submit" class="btn px-4" :class="isEditMode ? 'btn-warning text-dark' : 'btn-primary'">
              <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Saving...' : (isEditMode ? t('update') : t('save')) }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed, watch, inject } from 'vue'

const t = inject('t')

const props = defineProps({
    editData: {
        type: Object,
        default: null
    }
})

const emit = defineEmits(['submit-data'])

const loading = ref(false)
const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const today = computed(() => {
  return new Date().toISOString().split('T')[0]
})

const form = reactive({
  id: null,
  name: '',
  phone: '',
  bloodType: '',
  bookingType: 'scheduled',
  date: today.value,
  time: ''
})

const isEditMode = computed(() => !!props.editData)

watch(() => props.editData, (newData) => {
    if (newData) {
        Object.assign(form, {
            id: newData.id,
            name: newData.name,
            phone: newData.phone,
            bloodType: newData.bloodType,
            bookingType: newData.type === 'direct' ? 'walk-in' : newData.type,
            date: newData.date ? newData.date.split('T')[0] : today.value,
            time: newData.time || ''
        })
    } else {
        resetForm()
    }
})

const resetForm = () => {
    Object.assign(form, {
        id: null,
        name: '',
        phone: '',
        bloodType: '',
        bookingType: 'scheduled',
        date: today.value,
        time: ''
    })
    // Reset errors too
    Object.keys(errors).forEach(key => delete errors[key])
}

const confirmSubmit = () => {
    submitForm()
}

const errors = reactive({})

const validateForm = () => {
    // Reset errors
    Object.keys(errors).forEach(key => delete errors[key])
    
    let isValid = true
    
    if (!form.name || form.name.trim().length < 3) {
        errors.name = t('nameReq')
        isValid = false
    }
    
    // Syrian phone pattern example: 09xxxxxxxx (10 digits total)
    const phonePattern = /^09\d{8}$/
    if (!form.phone || !phonePattern.test(form.phone)) {
        errors.phone = t('phoneReq')
        isValid = false
    }
    
    if (!form.bloodType) {
        errors.bloodType = t('bloodReq')
        isValid = false
    }
    
    if (!form.bookingType) {
        errors.bookingType = t('typeReq')
        isValid = false
    }
    
    if (!form.date) {
        errors.date = t('dateReq')
        isValid = false
    } else if (new Date(form.date) < new Date(today.value)) {
        errors.date = t('datePast')
        isValid = false
    }
    
    if (!form.time) {
        errors.time = t('timeReq')
        isValid = false
    }
    
    return isValid
}

const clearError = (field) => {
    if (errors[field]) {
        delete errors[field]
    }
}

const submitForm = () => {
    if (!validateForm()) {
        return
    }

    loading.value = true
    
    emit('submit-data', { ...form })
    
    // Parent will handle confirmation, we just close this modal to show the next one clearly
    const closeBtn = document.querySelector('#bookingModal .btn-close')
    if (closeBtn) closeBtn.click()

    loading.value = false
}
</script>

<style scoped>
.form-control:focus, .form-select:focus {
    box-shadow: none;
    border-color: var(--bs-primary);
    background-color: #fff;
}
.input-group-text {
    border-color: #ced4da;
}
</style>
