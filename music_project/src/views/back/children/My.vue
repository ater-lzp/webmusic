<template>
    <div id="box">
        <ul>
            <li><img src="/images/LOGO2.png" alt="悦音阁" height="100"></li>
        </ul>
        <!-- 饼图 -->
        <div id="main" style="width: 600px; height: 600px"></div>

    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import echarts from "../../../ts/echarts";
import { use_total, use_mv_total } from "../../../ts/back/music";
const music_total = ref(0)
const mv_total = ref(0)

onMounted(async () => {
    const chartDom = document.getElementById("main")!;
    const myChart = echarts.init(chartDom);
    try {
        music_total.value = await use_total()
    } catch (error) { console.log(error); }
    try {
        mv_total.value = await use_mv_total()
    } catch (error) { console.log(error); }
    // 指定图表的配置项和数据
    const option = {
        title: {
            text: '网站资源占比',
            left: 'center'
        },
        series: [
            {
                type: 'pie',
                data: [
                    {
                        value: music_total.value,
                        name: '音乐'
                    },
                    {
                        value: mv_total.value,
                        name: 'MV'
                    }
                ],
                label: {            //饼图图形上的文本标签
                    show: true,
                        position: 'outside', //标签的位置
                        formatter: '{b}: {c} ({d}%)', // {b}表示名称，{c}表示数值，{d}%表示百分比
                        fontWeight: 'bold',
                        fontSize: 14
                }
            },
        ]
    };
    myChart.setOption(option)
})

</script>

<style scoped>
#box {
    width: 100%;
    height: 100%
}

ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
}

h1 {
    font-size: medium;
}

#main {
    margin: auto;
}
</style>