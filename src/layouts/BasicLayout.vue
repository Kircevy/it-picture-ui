<template>
  <div id="basicLayout">
    <a-layout style="min-height: 100vh">
      <a-layout-header v-if="firstSegment !== 'community'" class="header">
        <GlobalHeader />
      </a-layout-header>
      <a-layout>
        <GlobalSider class="sider" />
        <a-layout-content class="content">
          <router-view v-slot="{ Component }">
            <transition name="slide" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </a-layout-content>
      </a-layout>
      <a-layout-footer class="footer">
        <a href="" target="_blank"> 智绘灵图库 by wgzzz </a>
      </a-layout-footer>
    </a-layout>
  </div>
</template>

<script setup lang="ts">
import GlobalHeader from '@/components/GlobalHeader.vue'
import GlobalSider from '@/components/GlobalSider.vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const firstSegment = computed(() => {
  const pathArray = route.path.split('/').filter(Boolean)
  return pathArray[0] || ''
})
</script>

<style scoped>
#basicLayout .header {
  padding-inline: 20px;
  background: white;
  color: unset;
  margin-bottom: 1px;
  z-index: 1000;
}

#basicLayout .sider {
  background: #fff;
  border-right: 0.5px solid #eee;
  padding-top: 0px;
}

#basicLayout :deep(.ant-menu-root) {
  border-bottom: none !important;
  border-inline-end: none !important;
}

#basicLayout .content {
  padding: 0px;
  background: linear-gradient(to right, #fefefe, #fff);
  margin: 0px 10px 28px 10px;
}

#basicLayout .footer {
  background: #efefef;
  padding: 16px;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
}
</style>
