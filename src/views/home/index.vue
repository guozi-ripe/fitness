<template>
  <div class="home">
    <div class="top">
      <div class="left">2025年12月</div>
      <div class="right">
        <el-icon color="#d02ff"><RefreshRight /></el-icon>刷新
      </div>
    </div>
    <!-- 标签 -->
    <div class="tag">
      <div
        class="item"
        v-for="(item, index) in dateItems"
        :key="index"
        @click="toggleSelect(index)"
      >
        <div class="info" :class="{ selected: selectedIndex === index }">
          <div class="info_1">{{ item.day }}</div>
          <div class="info_2">{{ item.date }}</div>
          <!-- 选中勾图标 -->
          <div class="checkmark" v-if="selectedIndex === index">✓</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// 日期数据
const dateItems = ref([
  { day: "今天", date: "12/11" },
  { day: "明天", date: "12/12" },
  { day: "周六", date: "12/13" },
  { day: "周日", date: "12/14" },
  { day: "周一", date: "12/15" },
  { day: "周二", date: "12/16" },
  { day: "周三", date: "12/17" },
]);

// 当前选中的索引
const selectedIndex = ref(0); // 默认选中第一个

// 切换选中状态
const toggleSelect = (index) => {
  selectedIndex.value = index;
};
</script>

<style scoped>
.home {
  padding: 20px;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.left {
  font-size: 18px;
  font-weight: bold;
}

.right {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.tag {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
}

.item {
  margin: 8px;
  cursor: pointer;
}

.info {
  background-color: #f8f8f8;
  border: 1px solid #cac6c6;
  padding: 8px 15px;
  border-radius: 15px;
  text-align: center;
  position: relative; /* 为勾选图标定位做准备 */
  min-width: 80px;
  transition: all 0.3s ease; /* 添加过渡效果 */
}

/* 选中状态的样式 */
.info.selected {
  background-color: #ebf7f3;
  border: 1px solid #2bbd99;
  position: relative;
}

.info_1 {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 2px;
}

.info_2 {
  font-size: 12px;
  color: #c2bfbf;
}

/* 选中时的日期文字颜色变化 */
.info.selected .info_2 {
  color: #2bbd99;
}

/* 右下角勾选图标 */
.checkmark {
  position: absolute;
  bottom: 2px;
  right: 5px;
  color: #2bbd99;
  font-size: 12px;
  font-weight: bold;
}

/* 悬停效果 */
.info:hover {
  transform: translateY(-2px);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
</style>
