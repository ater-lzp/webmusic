<template>
    <div id="swiper">
        <h2>{{ swiper_title }}</h2>
        <el-carousel :height="props.swiper_height" motion-blur indicator-position="outside" :autoplay="true"
            :type="type" :direction="direction " >
            <el-carousel-item v-for="(item, index) in swiper_data" :key="index">
                <div class="box">
                    <el-row v-for=" row in swiper_row"
                        :style="{ 'display': 'flex', 'justify-content': 'space-evenly', 'align-items': 'center', 'height': `${parseInt(swiper_height as string) / (swiper_row as number)}vw` }">
                        <template v-for="(obj, i) in item" :key="obj">
                            <el-col :span="span" style="height: 100%;"
                                v-if="row == 1 ? i < (swiper_col as number) : row == 2 ? i >= (swiper_col as number) && i < 2 * (swiper_col as number) : i >= 2 * (swiper_col as number)">
                                <slot :item_obj="obj"></slot>
                            </el-col>
                        </template>
                    </el-row>
                </div>
            </el-carousel-item>
        </el-carousel>
    </div>
</template>

<script setup lang="ts">
import { defineProps, computed } from "vue";
const props = defineProps({
    swiper_title: {
        type: String
    },
    datalist: {
        type: Array
    },
    swiper_height: {
        type: String
    },
    swiper_row: {
        type: Number
    },
    swiper_col: {
        type: Number
    },
    span: {
        type: Number
    },
    type: {
        type: String,
        defualt:' '
    },
    direction:{
        type:String,
        defualt:"horizontal"
    }
})
const swiper_data = computed(() => {
    const arr: any[][] = [];
    (props.datalist as object[])?.forEach((item, index) => {
        const current = Math.floor(index / ((props.swiper_row as number) * (props.swiper_col as number)))
        const location = index / ((props.swiper_row as number) * (props.swiper_col as number)) - current
        if (!index || !location) {
            arr.push([item])
        } else arr[current].push(item)
    });
    return arr
})
</script>

<style scoped>
#swiper>h2 {
    text-align: center;
}

.demonstration {
    color: var(--el-text-color-secondary);
}

.el-carousel__item {
    display: flex;
    justify-content: center;
}

.el-carousel__item>.box {
    height: 100%;
}
</style>