<template>
  <div class="modal fade" id="confirmationModal" tabindex="-1" aria-labelledby="confirmModalLabel" aria-hidden="true" ref="modal" data-bs-backdrop="static">
    <div class="modal-dialog modal-dialog-centered modal-sm">
      <div class="modal-content border-0 shadow-lg text-center p-3 animate__animated animate__zoomIn">
        
        <div class="d-flex justify-content-center mb-3">
             <div class="rounded-circle d-flex align-items-center justify-content-center" 
                  :class="isDanger ? 'bg-danger-subtle' : 'bg-warning-subtle'"
                  style="width: 60px; height: 60px;">
                <i :class="isDanger ? 'bi-exclamation-triangle-fill text-danger' : 'bi-question-circle-fill text-warning'" class="fs-2"></i>
             </div>
        </div>

        <h5 class="fw-bold mb-2">{{ title }}</h5>
        <p class="text-secondary small mb-4">{{ message }}</p>

        <div class="d-flex justify-content-center gap-2">
            <button type="button" class="btn btn-light text-muted w-50" data-bs-dismiss="modal">{{ t('close') }}</button>
            <button type="button" class="btn w-50" 
                    :class="isDanger ? 'btn-danger' : 'btn-warning text-dark'"
                    @click="onConfirm">
                {{ isDanger ? t('cancel') : t('arrived') === 'وصل' ? 'تأكيد' : 'Confirm' }}
            </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'

const t = inject('t')

const props = defineProps({
    title: { type: String, default: 'Confirm Action' },
    message: { type: String, default: 'Are you sure you want to proceed?' },
    actionType: { type: String, default: 'edit' } // 'delete', 'edit', 'complete', 'move'
})

const emit = defineEmits(['confirm'])

const isDanger = computed(() => props.actionType === 'delete' || props.actionType === 'cancel')

const onConfirm = () => {
    emit('confirm')
    // Close modal via data-bs-dismiss on button mostly, but here custom
    const modalEl = document.getElementById('confirmationModal')
    if (window.bootstrap && modalEl) {
        const modal = window.bootstrap.Modal.getInstance(modalEl)
        if(modal) modal.hide()
    }
}
</script>
