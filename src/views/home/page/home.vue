<template>
<div class="h100">
  <el-container class="flex flex-column  h100">
    <el-header>
      <el-row>
        <el-col class="title-container" :span="6">
          <span class="title-text" @click="toggleMenu">Mnutec 智能任务系统</span>
        </el-col>
        <el-col :span="12">11</el-col>
        <el-col :span="6">
          <div  class="flex item-center" style="height: 60px;justify-content: flex-end">
            <el-avatar :src="img" size="small" class="mr1"></el-avatar>
            <span class="mr1">袁青青</span>
            <i class="el-icon-setting"></i>
          </div>

        </el-col>
      </el-row>
    </el-header>
    <el-container style="flex: 1">
    <el-aside style="width: unset">
      <el-menu style="text-align: left" :collapse="isCollapse" class="side-menu">
        <el-submenu v-for="(item,index) in routers" :key="index" :index="index.toString()" v-show="item.display" >
          <template slot="title">
            <i :class="item.icon"></i>
            <span @click="$router.push(item.path)">{{ item.name }}</span>
          </template>
          <el-menu-item v-for="(child,index2) in item.children" :key="index2" :index="index+'-'+index2" v-show="child.display" @click="$router.push(child.path)" >
            <i :class="child.icon"></i>
            <span>{{child.name}}</span>
          </el-menu-item>
        </el-submenu>
      </el-menu>
    </el-aside>
      <el-main>
        <router-view>

        </router-view>
      </el-main>
    </el-container>

  </el-container>
</div>
</template>

<script>
import routers from "@/views/home/router";
export default {
  name: "home",
  data(){
    return {
      routers,
      img:"https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png",
      isCollapse:true
    }
  },mounted() {

  },
  methods:{
    toggleMenu(){
      this.isCollapse = !this.isCollapse;
    }
  }
}
</script>

<style scoped>
@import "../../../assets/css/common.css";

.el-header, .el-footer {
  background-color: #B3C0D1;
  color: #333;
  text-align: center;
  line-height: 60px;
}

.el-aside {
  background-color: #D3DCE6;
  color: #333;
  text-align: center;
  line-height: 200px;
}

.el-main {
  background-color: #E9EEF3;
  color: #333;
  text-align: center;
  line-height: 160px;
}
.title-container{
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
  color: white;
  font-size: 1rem;
}
.title-text{
padding: 5px 10px;
  cursor: pointer;
}

.title-text:hover{
  background-color: #9ba7b4;
}

.side-menu:not(.el-menu--collapse){
  width: 200px;
}
</style>
