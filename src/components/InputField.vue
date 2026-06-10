<script setup>
defineProps({

  label: String,

  modelValue: [String, Number],

  type: {
    type: String,
    default: 'text',
  },

  placeholder: String,

  error: String,

})
</script>

<template>
  <div class="input-group">

    <label>
      {{ label }}
    </label>

    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :class="{ error: error }"
      @input="$emit('update:modelValue', $event.target.value)"
    />

    <span
      v-if="error"
      class="error-msg"
    >
      {{ error }}
    </span>

  </div>
</template>

<style scoped>
.input-group {
  margin-top: 14px;
}

label {
  display: block;
  font-weight: bold;
  color: #0f172a;
  margin-bottom: 8px;
}

input {
  width: 100%;
}

.error {
  border: 2px solid #dc2626 !important;
  background: #fef2f2;
}

.error-msg {
  display: block;
  margin-top: 6px;
  color: #dc2626;
  font-size: 14px;
  font-weight: 600;
}
</style>