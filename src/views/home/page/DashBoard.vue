<template>
<div class="container h100">
  <div class="header">
    <div class="info-card">
      <div class="icon-container">
        <i class="el-icon-money"></i>
      </div>
      <div class="value-container">
        <span>{{9999}}</span>
      </div>
    </div>
  </div>
  <div class="body"> </div>
  <div class="footer"> </div>

</div>
</template>

<script>
export default {
  name: "DashBoard"
}
</script>

<style scoped>
@import "../../../assets/css/common.css";
.header{
  display: flex;
  align-content: center;
  justify-content: space-between;
  line-height: normal;
}

.info-card{
  display: flex;
  padding: 20px;
  background: #42b983;
  color: white;
  font-size: 20px;

}

.container{
  line-height: unset;
}
</style>