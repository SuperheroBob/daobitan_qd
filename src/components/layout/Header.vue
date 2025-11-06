<template>
    <!-- nav导航栏 -->
    <div class="nav-box">
        <div class="nav-logo">
            <img src="@/assets/logo.png" alt="logo">
        </div>
        <el-menu :default-active="$route.path" router class="el-menu-demo" mode="horizontal"
            active-text-color="#02b2b5">
            <el-menu-item index="/home">
                <router-link to="/">首页</router-link>
            </el-menu-item>

            <el-menu-item index="/news">
                <router-link to="/news">新闻资讯</router-link>
            </el-menu-item>

            <el-menu-item index="/getjob">
                <router-link to="/getjob">招生就业</router-link>
            </el-menu-item>

            <!-- 企业概况 -->
            <el-sub-menu index="/company">
                <template #title>
                    <router-link to="/company">企业概况</router-link>
                </template>
                <el-menu-item index="/company/content">
                    <router-link to="/company/content">企业简介</router-link>
                </el-menu-item>
                <el-menu-item index="/company/scene">
                    <router-link to="/company/scene">企业风光</router-link>
                </el-menu-item>
                <el-menu-item index="/company/board">
                    <router-link to="/company/board">董事会</router-link>
                </el-menu-item>
                <el-menu-item index="/company/lead">
                    <router-link to="/company/lead">现任领导</router-link>
                </el-menu-item>
                <el-menu-item index="/company/set">
                    <router-link to="/company/set">机构设置</router-link>
                </el-menu-item>
            </el-sub-menu>

            <!-- 教育教学 -->
            <el-sub-menu index="/education">
                <template #title>
                    <router-link to="/education">教育教学</router-link>
                </template>
                <el-menu-item index="/education/troops">
                    <router-link to="/education/troops">师资队伍</router-link>
                </el-menu-item>
                <el-menu-item index="/education/gain">
                    <router-link to="/education/gain">科研成果</router-link>
                </el-menu-item>
                <el-menu-item index="/education/course">
                    <router-link to="/education/course">优质课程</router-link>
                </el-menu-item>
                <el-menu-item index="/education/project">
                    <router-link to="/education/project">特色项目</router-link>
                </el-menu-item>
            </el-sub-menu>

            <!-- 荣誉展示 -->
            <el-sub-menu index="/reveal">
                <template #title>
                    <router-link to="/reveal">荣誉展示</router-link>
                </template>
                <el-menu-item index="/reveal/match">
                    <router-link to="/reveal/match">学科竞赛</router-link>
                </el-menu-item>
                <el-menu-item index="/reveal/fruilt">
                    <router-link to="/reveal/fruilt">教学成果</router-link>
                </el-menu-item>
                <el-menu-item index="/reveal/server">
                    <router-link to="/reveal/server">社会服务</router-link>
                </el-menu-item>
                <el-menu-item index="/reveal/honur">
                    <router-link to="/reveal/honur">企业荣誉</router-link>
                </el-menu-item>
            </el-sub-menu>
        </el-menu>
    </div>
    <!-- 路由出口 -->
    <router-view></router-view>
</template>

<script setup lang="ts">


</script>

<style lang="less" scoped>
a {
    text-decoration: none;
    color: #999;

    &:hover {
        color: black;
    }
}

.el-menu.el-menu--horizontal {
    border-bottom: 0;
    display: flex !important;
    flex-wrap: nowrap !important;
    min-width: 900px !important; // 确保菜单有足够宽度
    overflow: visible !important; // 防止截断
}

:deep(.el-menu-item) {
    font-size: 16px;
}

:deep(.el-sub-menu__title) {
    font-size: 16px;
}

:deep(.el-menu--horizontal > .el-menu-item) {
    margin: 0 10px;
}

.nav-box {
    background-color: white;
    box-shadow: 0px 2px 8px rgba(29, 41, 57, 0.08);
    width: 100%;
    min-width: 1400px;
    height: 6.25rem;
    display: flex;
    justify-content: center;
    align-items: center;

    .nav-logo {
        cursor: pointer;
        height: 4.375rem;
        margin-right: 100px;

        img {
            width: 100%;
            height: 100%;
            object-fit: contain;
        }
    }
}
</style>