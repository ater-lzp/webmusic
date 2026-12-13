<template>
    <div id="panel">
        <div id="main1" style="width: 33%; height: 300px"></div>
        <div id="main2" style="width: 33%; height: 300px"></div>
        <div id="main3" style="width: 33%; height: 300px"></div>
    </div>
</template>

<script setup lang="ts">
import {  onMounted } from "vue";
import { use_get_type_total } from "../../../ts/back/user";
import echarts from "../../../ts/echarts";

const label = {            //饼图图形上的文本标签
    show: true,
        position: 'outside', //标签的位置
        formatter: '{b}: {c} ({d}%)', // {b}表示名称，{c}表示数值，{d}%表示百分比
        fontSize: 12
}

onMounted(async() => {
    let age_totals
    let gender_totals
    let state_totals
    const chartDom1 = document.getElementById("main1")!;
    const myChart1 = echarts.init(chartDom1);
    const chartDom2 = document.getElementById("main2")!;
    const myChart2 = echarts.init(chartDom2);
    const chartDom3 = document.getElementById("main3")!;
    const myChart3 = echarts.init(chartDom3);
    // 加载数据
try {
   age_totals = await use_get_type_total('age')
} catch (error) {console.log(error);}
try {
    gender_totals = await use_get_type_total('gender')
} catch (error) {console.log(error);}
try {
    state_totals = await use_get_type_total('state')
} catch (error) {console.log(error);}
    // 设置
    const option1 = {
        title: {
            text: '用户账户状态占比',
            left: 'center'
        },
        series: [
            {
                radius: '50%',
                type: 'pie',
                data: [
                    {
                        value: state_totals['禁用中'],
                        name: '禁用中'
                    },
                    {
                        value: state_totals['正常'],
                        name: '正常'
                    }
                ],
                label
            },
        ]
    };
    const option2 = {
        title: {
            text: '用户性别占比',
            left: 'center'
        },
        series: [
            {
                radius: '50%',
                type: 'pie',
                data: [
                    {
                        value: gender_totals['男'],
                        name: '男'
                    },
                    {
                        value: gender_totals['女'],
                        name: '女'
                    }
                ],
                label
            },
        ]
    };
    const option3 = {
        title: {
            text: '用户年龄段占比',
            left: 'center'
        },
        series: [
            {
                radius: '50%',
                type: 'pie',
                data: [
                    {
                        value: age_totals['0-11岁'],
                        name: '12岁以下'
                    },
                    {
                        value: age_totals['12-20岁'],
                        name: '12-20岁'
                    },
                    {
                        value: age_totals['21-60岁'],
                        name: '21-60岁'
                    },
                    {
                        value: age_totals['60岁以上'],
                        name: '60岁以上'
                    },
                ],
                label
            },
        ]
    };
    // 创建
    myChart1.setOption(option1)
    myChart2.setOption(option2)
    myChart3.setOption(option3)
})
</script>

<style scoped>
#panel {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-evenly;
    align-items: center
}
</style>