<template>
<div class="task-detail">
  <div class="header">
    <span>{{task.title}}</span>
    <el-button size="small" @click="saveTask">更新</el-button>
  </div>
  <div class="content">
    <!-- 富文本编辑器组件 -->
    <quill-editor class="editor" v-model="task.content" ref="myQuillEditor"></quill-editor>
  </div>
</div>
</template>

<script>
import {getTaskDetail, updateTask} from "@/api";

export default {
  name: "TaskDetail",
  data(){
    return {

      task:{id:this.$route.params.id}
    }
  },
  mounted() {
    getTaskDetail(this.task.id).then(res=>{
      this.task = res.data.data;
    })
  },
  methods:{
    saveTask(){
      updateTask(this.task.id,this.task).then(res=>{
        if(res.data.code===200){
          this.$message.success("保存成功")
        }
      })
    }
  }

}
</script>

<style scoped>
.task-detail{
  height: 100%;
  display: flex;
  flex-direction: column;
}



.task-detail .header{
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.task-detail .content{
  flex: 1;
  overflow-y: auto;
}
.content .editor{


}
.content .editor >>> .ql-toolbar{
  position: sticky;
  top: 0;
  z-index: 1;
  background: white;
}
</style>