<template>
  <div>
    <h1 class="home_title" style="text-align: center">
      <el-button @click="getPreYearData">
        <el-icon>
          <ArrowLeft />
        </el-icon>
        上一年
      </el-button>
      &nbsp;&nbsp;&nbsp;&nbsp;
      <span>{{ year }}年学员数量</span>
      &nbsp;&nbsp;&nbsp;&nbsp;
      <el-button @click="getNextYearData">
        下一年
        <el-icon>
          <ArrowRight />
        </el-icon>
      </el-button>
    </h1>
    <div id="myChart" style="width: 100%; height: 600px"></div>
  </div>
</template>

<script setup lang="ts">
import { findStudenDate } from '@/api/student'
import * as echarts from 'echarts'
import { ElMessage } from 'element-plus'
import { onMounted, ref } from 'vue'

const year = ref(new Date().getFullYear())

const drawChart = () => {
  findStudenDate(year.value + '').then((response) => {
    if (response.status == '0') {
      // 基于准备好的dom，初始化echarts实例
      var myChart = echarts.init(document.getElementById('myChart'))

      const dataArr = ['0']
      if (response.data && response.data.length) {
        response.data.forEach((item) => {
          // parseInt 字符串转整数
          dataArr[parseInt(item._id) - 1] = item.count
        })
      } else {
        ElMessage({
          message: '当前年份无数据',
          type: 'warning',
        })
      }
      // 绘制图表
      myChart.setOption({
        title: {},
        tooltip: {},
        xAxis: {
          data: [
            '01',
            '02',
            '03',
            '04',
            '05',
            '06',
            '07',
            '08',
            '09',
            '10',
            '11',
            '12',
          ],
        },
        yAxis: {
          type: 'value',
        },
        series: [
          {
            type: 'bar',
            data: dataArr,
          },
        ],
      })
    }
  })
}

// 上一年点击事件
const getPreYearData = () => {
  year.value--
  drawChart()
}

// 下一年点击事件
const getNextYearData = () => {
  year.value++
  drawChart()
}

// 在 setup 中直接使用 document.getElementById('') 时，DOM 可能还未渲染完成。
onMounted(() => {
  drawChart()
})
</script>

<style scoped></style>
