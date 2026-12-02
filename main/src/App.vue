<script setup lang="ts">
import { ref } from 'vue';
import IconAccessibility from '~icons/carbon/accessibility';
import IconAlarm from '~icons/carbon/alarm';
import IconUndefinedFilled from '~icons/carbon/undefined-filled';
import IconWheat from '~icons/carbon/wheat';
import IconWarningAlt from '~icons/carbon/warning-alt';
import IconWorshipJewish from '~icons/carbon/worship-jewish';
import IconUndefined from '~icons/carbon/undefined';

defineOptions({
  name: 'VueCounter',
});

console.log('Vue Counter');

const count = ref(7);
</script>

<template>
  <h1>Vue</h1>
  <button @click="count++">Count: {{ count }}</button>

  <br />
  <br />

  <!-- <div> -->
  <IconAccessibility />
  <IconAlarm />
  <IconUndefinedFilled style="font-size: 2em; color: red" />
  <IconWarningAlt />
  <IconWheat style="font-size: 2em; color: red" />
  <IconWorshipJewish />
  <IconUndefined style="color: purple" />
</template>
