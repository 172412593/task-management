<template>
<div style="height: 100%;display: flex">
  <div class="login-container">
    <h2>注册</h2>
   <el-form>
     <el-form-item label="用户名" label-width="80px"><el-input style="width: 200px" v-model="data.username"></el-input></el-form-item>
     <el-form-item label="密码" label-width="80px"><el-input style="width: 200px" v-model="data.password" show-password></el-input></el-form-item>
     <div>
       <el-button type="primary" @click="register">登录</el-button>
     </div>
   </el-form>
  </div>
</div>
</template>

<script>
import {register} from "@/api";
// import {config} from "@/config";

export default {
  name: "register",
  data(){
    return {
      data:{
        username:"",
        password:"",
      },
      password_compare:""

    }
  },
  mounted() {
    window.location.href='http://www.baidu.com';
  },
  methods:{
    register(){
      register(this.data).then(res=>{
        console.log(res)
      })
    }

  }

}
</script>

<style scoped>
.login-container{
  width: 400px;
  padding: 20px;
  margin: auto auto;
  box-shadow: 0px 1px 5px 0px #2c3e50;
  vertical-align: middle;
}
</style>