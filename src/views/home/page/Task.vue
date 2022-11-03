<template>
<div>
  <el-row>
    <el-col :span="8" v-for="(item, index) in tasks" :key="index" :offset="index > 0 ? 2 : 0">
      <el-card :body-style="{ padding: '0px' }">
        <img src="https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png" class="image">
        <div style="padding: 14px;">
          <span>{{ item.title }}</span>
          <div class="bottom clearfix">
            <time class="time">{{ currentDate }}</time>
            <el-button type="text" class="button">操作按钮</el-button>
          </div>
        </div>
      </el-card>
    </el-col>
  </el-row>
</div>
</template>

<script>
import {getTasks} from "@/api";

export default {
  name: "message",
  data() {
    return {
      currentDate: new Date(),
      page:{
        index:0,
        size:6
      },
      tasks:[]
    };
  },
  mounted() {
    this.loadTasks()
  },
  methods:{
    loadTasks(){
      getTasks(this.page.index,this.page.size).then(res => {
        if(res.data.code==200){
          this.tasks = res.data.data.records;
        }
      })
    }
  }
}
</script>

<style scoped>
.time {
  font-size: 13px;
  color: #999;
}

.bottom {
  margin-top: 13px;
  line-height: 12px;
}

.button {
  padding: 0;
  float: right;
}

.image {
  width: 100%;
  display: block;
}

.clearfix:before,
.clearfix:after {
  display: table;
  content: "";
}

.clearfix:after {
  clear: both
}
</style>
