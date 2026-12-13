<template>
        <div id="music_aplayer"> </div>
</template>
<script setup lang="ts">
import { onMounted } from "vue";
import 'aplayer/dist/APlayer.min.css';
import { use_create_aplayer } from "../ts/aplayer";
onMounted(() => {
  use_create_aplayer('music_aplayer')
})
</script>
<style scoped>
</style>