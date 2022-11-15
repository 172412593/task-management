<template>
<div>
  <div class="task-container">
    <el-card class="task" :body-style="{ padding: '0px',width:'350px' }" v-for="(item,index) in tasks" :key="index">
      <img src="https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png"  height="200px" class="image">
      <div style="padding: 14px;">
        <span class="task-title">{{ item.title }}</span>
        <div class="bottom clearfix">
          <time class="time">{{ currentDate.toLocaleString() }}</time>
          <el-button type="text" class="button" @click="gotoDetail(item.id)">查看任务</el-button>
        </div>
      </div>
    </el-card>
  </div>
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
    },
    gotoDetail(id){
      this.$router.push({
        name:'任务详情',
        params:{
          id:id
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

.task-title{
  font-size: 18px;
  font-weight: 700;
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

.task-container {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.task{
  margin: 10px;
}
</style>
