<template>
    <h4 class="mb-4">Update Withdrawal Status</h4>
    <div class="row">
        <div class="col-lg-6">
            <div class="alert alert-success alert-dismissible message" v-if="updated">
                The status has been updated.
                <button type="button" class="btn-close" @click="updated = false"></button>
            </div>
            <h5>{{ (withdrawal || {}).email }}</h5>
            <div class="mb-2">
                <label>Amount:</label> ${{ (withdrawal || {}).amount }}
            </div>
            <div class="mb-3">
                <label>Requested On:</label> {{ formattedDateTime((withdrawal || {}).created_at) }}
            </div>
            <h5>Bank Information</h5>
            <div class="mb-2">
                <label>Country:</label> {{ (withdrawal || {}).country }}
            </div>
            <div class="mb-2">
                <label>Currency:</label> {{ (withdrawal || {}).currency }}
            </div>
            <div class="mb-2">
                <label>Holder Name:</label> {{ (withdrawal || {}).holder_name }}
            </div>
            <div class="mb-2">
                <label>Bank Name:</label> {{ (withdrawal || {}).bank_name }}
            </div>
            <div class="mb-2">
                <label>Routing Number:</label> {{ (withdrawal || {}).routing_number }}
            </div>
            <div class="mb-2">
                <label>Account Number:</label> {{ (withdrawal || {}).account_number }}
            </div>
            <div class="mb-2">
                <label>IBAN:</label> {{ (withdrawal || {}).iban }}
            </div>
            <div class="mb-2">
                <label>Current Status:</label> {{ (withdrawal || {}).status }}
            </div>
            <div class="mb-2" v-if="current_status === 'rejected'">
                <label>Reason:</label>
                <p>{{ (withdrawal || {}).reason }}</p>
            </div>
            <div v-if="!['completed', 'rejected', 'canceled'].includes(current_status)">
                <div class="mb-3">
                    <label for="status">Status</label>
                    <select id="status" class="form-control" v-model="status">
                        <option value="verified" v-if="current_status === 'pending'">
                            Verified
                        </option>
                        <option value="in-progress" v-if="['pending', 'verified'].includes(current_status)">
                            In Progress
                        </option>
                        <option value="completed" v-if="['pending', 'verified', 'in-progress'].includes(current_status)">
                            Complete
                        </option>
                        <option value="rejected" v-if="['pending', 'verified', 'in-progress'].includes(current_status)">
                            Reject
                        </option>
                    </select>
                    <label for="status" class="text-danger small">{{ error_bag.status }}</label>
                </div>
                <div class="mb-3" v-if="status === 'rejected'">
                    <label for="reason">Reason</label>
                    <textarea id="reason" class="form-control"
                              v-model="reason" placeholder="Enter reason..."></textarea>
                </div>
                <div class="d-grid">
                    <button class="btn btn-primary" :disabled="!validated" @click="updateStatus">
                        Update
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onBeforeMount } from 'vue'
import { useStore } from 'vuex'
import { useRoute, useRouter } from 'vue-router'
import { formattedDateTime, cloneObject } from '@/lib/helpers'
import request from '@/axios/request/admin/auth'

const store = useStore()
const route = useRoute(), router = useRouter()

const loading = ref(false)
const withdrawal_id = computed(() => route.params.id)
const withdrawal = ref(null)
const current_status = computed(() => (withdrawal.value || {}).status)
const status = ref(''), reason = ref('')
const updated = ref(false)
const error_bag = ref(initErrors())
const validated = computed(() => !loading.value)

onBeforeMount(() => {
    request.fetchWithdrawal(withdrawal_id.value).then(({ data }) => {
        withdrawal.value = data.withdrawal
    }).catch(({ response }) => {
        if (response && response.status === 404) {
            router.push({name: 'admin.withdrawals'})
        }
    })
})

function initErrors() {
    return {
        status: '',
    }
}

const updateStatus = () => {
    loading.value = true
    updated.value = false
    request.updateWithdrawal(withdrawal_id.value, {
        status: status.value,
        reason: reason.value,
    }).then(() => {
        updated.value = true
        withdrawal.value = cloneObject(withdrawal.value)
        withdrawal.value.status = status.value
    }).catch(({ response }) => {
        if (response) {
            if (response.data && response.data.errors) {
                const bag = initErrors(), errors = response.data.errors
                for (const field in errors) bag[field] = errors[field][0]
                error_bag.value = bag
            } else if (response.status === 404) {
                router.push({name: 'admin.withdrawals'})
            }
        }
    }).finally(() => loading.value = false)
}
</script>
