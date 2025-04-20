<template>
  <div class="community-container">
    <!-- 顶部导航栏 -->
    <div class="community-header">
      <div class="header-content">
        <div class="header-left">
          <h1 class="site-title">智绘灵图社区</h1>
          <div class="search-box">
            <a-input-search
              v-model:value="searchParams.searchText"
              placeholder="输入文章、标签进行搜索"
              style="width: 300px"
              @search="onSearch"
            />
          </div>
        </div>
        <div class="header-right">
          <RouterLink to="/community/createPost">
            <a-button class="submit-button">
              <edit-outlined />
              写文章
            </a-button>
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- 主体内容区 -->
    <div class="community-content">
      <!-- 左侧导航 -->
      <div class="sidebar">
        <div class="sidebar-menu">
          <div class="menu-item active">
            <home-outlined />
            <span>推荐</span>
          </div>
          <div class="menu-item">
            <fire-outlined />
            <span>热门</span>
          </div>
          <div class="menu-item">
            <star-outlined />
            <span>收藏</span>
          </div>
        </div>

        <div class="sidebar-divider"></div>

        <div class="sidebar-tags">
          <h3>热门标签</h3>
          <div class="tag-list">
            <a-tag
              v-for="(tag, index) in postTags"
              :key="index"
              :color="getTagColor(tag.category)"
              class="tag-item"
              >{{ tag.name }}</a-tag
            >
          </div>
        </div>
      </div>
      <!-- 中间文章列表 -->
      <div class="main-content">
        <div class="content-tabs">
          <a-tabs v-model:activeKey="activeTab" >
            <a-tab-pane key="recommend" tab="推荐" >
              <div class="post-list" >
                <div v-for="(post, index) in communityPosts" :key="index" class="post-item" @click="handlePostClick(post.id)">
                  <div class="post-info">
                    <div class="post-title" v-html="highlightText(post?.title)"></div>
                    <div class="post-summary" v-html="highlightText(post?.summary)"></div>
                    <div class="post-meta">
                      <img
                        :src="post?.userAvatar || '/default-avatar.png'"
                        class="avatar"
                        alt="user avatar"
                      />
                      <span class="author">{{ post?.userName }}</span>
                      <span class="time">{{
                        dayjs(post?.createTime).format('YYYY-MM-DD HH:mm:ss')
                      }}</span>
                      <span class="tags">
                        <a-tag v-for="tag in post?.tagList" :key="tag" :color="getTagColor(tag)">
                          {{ tag }}
                        </a-tag>
                      </span>
                      <span class="stats">
                        <eye-outlined /> {{ post?.viewCount }} <like-outlined />
                        {{ post?.likeCount }} <message-outlined /> {{ post?.commentCount }}
                      </span>
                    </div>
                  </div>
                  <div class="post-cover" v-if="post?.imageUrl">
                    <img :src="post?.imageUrl" :alt="post?.title" />
                  </div>
                </div>
              </div>
            </a-tab-pane>
            <a-tab-pane key="hot" tab="热门文章">
              <div class="post-list">
                <!-- 热门文章列表，与推荐相同，实际项目中可根据不同接口展示 -->
                <div v-for="(post, index) in hotcommunityPosts" :key="index" class="post-item">
                  <div class="post-info">
                    <div class="post-title" v-html="highlightText(post.title)"></div>
                    <div class="post-summary" v-html="highlightText(post.summary)"></div>
                    <div class="post-meta">
                      <span class="author">{{ post.author }}</span>
                      <span class="time">{{ post.time }}</span>
                      <span class="tags">
                        <a-tag v-for="tag in post.tags" :key="tag" :color="getTagColor(tag)">
                          {{ tag }}
                        </a-tag>
                      </span>
                      <span class="stats">
                        <eye-outlined /> {{ post.views }} <like-outlined /> {{ post.likes }}
                        <message-outlined /> {{ post.comments }}
                      </span>
                    </div>
                  </div>
                  <div class="post-cover" v-if="post.cover">
                    <img :src="post.cover" :alt="post.title" />
                  </div>
                </div>
              </div>
            </a-tab-pane>
            <a-tab-pane key="discussion" tab="讨论/问答">
              <!-- 讨论内容，留空 -->
              <a-empty description="暂无内容" />
            </a-tab-pane>
            <a-tab-pane key="live" tab="直播">
              <!-- 直播内容，留空 -->
              <a-empty description="暂无内容" />
            </a-tab-pane>
            <a-tab-pane key="course" tab="课程">
              <!-- 课程内容，留空 -->
              <a-empty description="暂无内容" />
            </a-tab-pane>
          </a-tabs>
        </div>
      </div>

      <!-- 右侧热门内容 -->
      <div class="sidebar-right">
        <div class="community-section">
          <h3>社区推荐</h3>
          <div class="community-list">
            <div class="community-item">
              <div class="community-logo">
                <img
                  src="https://img.alicdn.com/imgextra/i1/O1CN01mWRJ8q1ZMcPzfJYxW_!!6000000003183-2-tps-200-200.png"
                  alt="华为开发者社区"
                />
              </div>
              <div class="community-info">
                <div class="community-name">华为开发者空间</div>
                <div class="community-desc">
                  华为开发者空间，是为全球开发者打造的专属开发空间，汇聚了华为开发资源...
                </div>
                <div class="community-stats">4,476,143 成员</div>
              </div>
              <div class="community-action">
                <a-button size="small">写文章</a-button>
              </div>
            </div>

            <div class="community-item">
              <div class="community-logo">
                <img
                  src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
                  alt="开放原子开发者工作坊"
                />
              </div>
              <div class="community-info">
                <div class="community-name">开放原子开发者工作坊</div>
                <div class="community-desc">
                  开放原子开发者工作坊旨在鼓励更多人参与开源活动，与志同道合的开发者们...
                </div>
                <div class="community-stats">608,478 成员</div>
              </div>
              <div class="community-action">
                <a-button size="small">+ 加入社区</a-button>
              </div>
            </div>

            <div class="community-item">
              <div class="community-logo">
                <img src="https://img01.yzcdn.cn/vant/logo.png" alt="ViewDesign" />
              </div>
              <div class="community-info">
                <div class="community-name">ViewDesign</div>
                <div class="community-desc">
                  基于 Vue.js 3 的企业级 UI 组件库和中后台系统解决方案，为数万开发者服务。
                </div>
                <div class="community-stats">407,076 成员</div>
              </div>
              <div class="community-action">
                <a-button size="small">+ 加入社区</a-button>
              </div>
            </div>
          </div>
        </div>

        <div class="hot-post-section">
          <h3>热门文章</h3>
          <div class="hot-post-list">
            <div class="hot-post-item">
              <div class="hot-post-title">
                Stable Diffusion太慢？国内高并发AI绘画方案，5倍速+99%可用性
              </div>
              <div class="hot-post-meta">
                <span><eye-outlined /> 3.2万</span>
                <span><like-outlined /> 526</span>
              </div>
            </div>
            <div class="hot-post-item">
              <div class="hot-post-title">DeepSeek-R1本地部署指南：Windows和Mac平台的部署流程</div>
              <div class="hot-post-meta">
                <span><eye-outlined /> 1.5万</span>
                <span><like-outlined /> 432</span>
              </div>
            </div>
            <div class="hot-post-item">
              <div class="hot-post-title">DeepSeek顺中的文明印记：《医心方》</div>
              <div class="hot-post-meta">
                <span><eye-outlined /> 0.8万</span>
                <span><like-outlined /> 218</span>
              </div>
            </div>
            <div class="hot-post-item">
              <div class="hot-post-title">DeepSeek顺中的文明印记：《千金方》</div>
              <div class="hot-post-meta">
                <span><eye-outlined /> 1.1万</span>
                <span><like-outlined /> 342</span>
              </div>
            </div>
            <div class="hot-post-item">
              <div class="hot-post-title">使用Vue3和TypeScript构建高性能Web应用：最佳实践</div>
              <div class="hot-post-meta">
                <span><eye-outlined /> 2.7万</span>
                <span><like-outlined /> 489</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  HomeOutlined,
  FireOutlined,
  StarOutlined,
  EditOutlined,
  EyeOutlined,
  LikeOutlined,
  MessageOutlined,
} from '@ant-design/icons-vue'
import { getTagListUsingGet } from '@/api/tagController.ts'
import { listCommunityPostVoByPageUsingPost } from '@/api/communityPostController.ts'
import { message } from 'ant-design-vue'
// 使用 dayjs 等库格式化
import dayjs from 'dayjs'
import router from '@/router'

// 点击文章跳转到详情页
const handlePostClick = (id : number) => {
  router.push({
    path: `/community/postDetail/${id}`,
    // params: { id }         // 传递参数
  })
}

const activeTab = ref('recommend')

// 搜索功能
const onSearch = () => {
  fetchPosts()
}

// 高亮显示搜索词
const highlightText = (text: string | undefined) => {
  if (!text || !searchParams.searchText || searchParams.searchText.trim() === '') return text || ''

  // 将搜索词中的特殊字符进行转义，避免正则表达式错误
  const escapeRegExp = (string: string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }

  const searchWords = searchParams.searchText
  let highlightedText = text
  const escapedWord = escapeRegExp(searchWords.trim())
  if (escapedWord) {
    const regex = new RegExp(`(${escapedWord})`, 'gi')
    highlightedText = highlightedText.replace(regex, '<span class="highlight">$1</span>')
  }
  // 应用高亮
  // searchWords.forEach((word) => {
  //   const escapedWord = escapeRegExp(word.trim())
  //   if (escapedWord) {
  //     const regex = new RegExp(`(${escapedWord})`, 'gi')
  //     highlightedText = highlightedText.replace(regex, '<span class="highlight">$1</span>')
  //   }
  // })

  return highlightedText
}

// 获取标签颜色
const getTagColor = (tag?: string | null) => {
  // 处理空值情况
  if (!tag) return '#2ad73c' // 返回默认颜色

  const colors = [
    'blue',
    'green',
    'orange',
    'purple',
    'cyan',
    'red',
    'volcano',
    'geekblue',
    'lime',
    'magenta',
  ]
  const hash = tag.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return colors[hash % colors.length]
}

const postTags = ref<API.Tag[]>([])
const getPostTags = async () => {
  const response = await getTagListUsingGet()
  if (response.data.code === 0) {
    postTags.value = response.data.data ?? []
  } else {
    message.error('获取图片列表失败，' + response.data.message)
  }
}

// 获取文章数据
const communityPosts = ref<API.CommunityPostVO[]>([])
const searchParams = reactive<API.CommunityPostQueryRequest>({
  current: 1,
  pageSize: 10,
  sortField: 'createTime',
  sortOrder: 'descend',
  searchText: '',
})
const fetchPosts = async () => {
  const response = await listCommunityPostVoByPageUsingPost(searchParams, {})
  if (response.data.code === 0) {
    // 获取成功
    communityPosts.value = response.data.data?.records ?? []
  } else {
    message.error('获取图片列表失败，' + response.data.message)
  }
}

// 模拟热门文章数据，可以和普通文章相同
const hotcommunityPosts = ref([
  {
    title: 'SpringBoot 3.0新特性详解及实战应用',
    summary:
      '本文全面介绍了SpringBoot 3.0的核心新特性，包括对GraalVM原生镜像的支持、Spring 6整合、Jakarta EE 9+迁移等，并通过实际案例展示了如何利用这些特性提升应用性能。',
    author: 'Java架构师',
    time: '2023-04-11',
    tags: ['Spring Boot', 'Java', '后端'],
    views: 21354,
    likes: 512,
    comments: 67,
    cover: 'https://picsum.photos/id/242/200/150',
  },
  {
    title: 'NextJS 13深度解析：App Router的革命性变化',
    summary:
      '本文深入剖析了NextJS 13引入的App Router架构，详细讲解了Server Components、嵌套路由、数据获取新方式等革命性变化，以及如何从Pages Router平滑迁移。',
    author: 'React专家',
    time: '2023-04-09',
    tags: ['NextJS', 'React', '前端框架'],
    views: 18762,
    likes: 423,
    comments: 51,
    cover: 'https://picsum.photos/id/243/200/150',
  },
  {
    title: '深度学习在图像处理中的应用：从理论到实践',
    summary:
      '本文系统介绍了深度学习在图像处理领域的最新应用，包括图像分类、目标检测、图像分割和风格迁移等技术的原理及实现方法，并提供了完整的实战案例。',
    author: 'AI研究员',
    time: '2023-04-07',
    tags: ['深度学习', '图像处理', 'AI'],
    views: 16543,
    likes: 378,
    comments: 43,
    cover: 'https://picsum.photos/id/244/200/150',
  },
  {
    title: 'Docker容器化部署全栈应用：最佳实践与优化策略',
    summary:
      '本文分享了使用Docker容器化部署全栈应用的完整流程，涵盖了前后端服务、数据库、缓存等组件的容器化策略，以及在生产环境中的性能优化和安全加固方法。',
    author: 'DevOps工程师',
    time: '2023-04-04',
    tags: ['Docker', '容器化', 'DevOps'],
    views: 14297,
    likes: 346,
    comments: 38,
    cover: 'https://picsum.photos/id/245/200/150',
  },
  {
    title: '微服务架构下的API设计原则与实践',
    summary:
      '本文探讨了微服务架构中API设计的核心原则，包括RESTful规范、版本控制、错误处理、文档生成等关键环节，并结合真实项目案例分析了常见的设计陷阱及解决方案。',
    author: '系统架构师',
    time: '2023-04-02',
    tags: ['微服务', 'API设计', '系统架构'],
    views: 13854,
    likes: 329,
    comments: 41,
    cover: 'https://picsum.photos/id/246/200/150',
  },
])

onMounted(() => {
  getPostTags()
  fetchPosts()
})
</script>

<style scoped>
.community-container {
  max-width: 100%;
  min-height: 100vh;
  background-color: #f7f8fa;
}

/* 顶部导航栏样式 */
.community-header {
  background-color: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  padding: 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.site-title {
  font-size: 20px;
  font-weight: bold;
  margin: 0;
  color: #1890ff;
}

.search-box {
  margin-left: 20px;
}

/* 主体内容样式 */
.community-content {
  max-width: 1400px;
  margin: 20px auto;
  display: grid;
  grid-template-columns: 200px 1fr 300px;
  gap: 20px;
  padding: 0 20px;
}

/* 左侧侧边栏样式 */
.sidebar {
  background-color: #fff;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.sidebar-menu {
  margin-bottom: 20px;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 10px 15px;
  margin-bottom: 5px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.menu-item:hover {
  background-color: #f0f7ff;
}

.menu-item.active {
  background-color: #e6f7ff;
  color: #1890ff;
  font-weight: 500;
}

.menu-item span {
  margin-left: 10px;
}

.sidebar-divider {
  height: 1px;
  background-color: #f0f0f0;
  margin: 15px 0;
}

.sidebar-tags h3 {
  font-size: 16px;
  margin-bottom: 15px;
  color: #333;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-item {
  cursor: pointer;
  margin-bottom: 8px;
}

/* 中间主内容样式 */
.main-content {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.content-tabs :deep(.ant-tabs-nav) {
  margin-bottom: 0;
  padding: 0 15px;
}

.post-list {
  padding: 0 15px 15px;
}

.post-item {
  display: flex;
  padding: 20px 0;
  border-bottom: 1px solid #f0f0f0;
}

.post-item:last-child {
  border-bottom: none;
}

.post-info {
  flex: 1;
  padding-right: 15px;
}

.post-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
  cursor: pointer;
}

.post-title:hover {
  color: #1890ff;
}

.post-summary {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-meta {
  font-size: 13px;
  color: #999;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.author {
  font-weight: 500;
  color: #666;
}

.avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid rgba(255, 255, 255, 0.6);
}

.stats {
  display: flex;
  gap: 10px;
}

.post-cover {
  width: 200px;
  height: 150px;
  border-radius: 8px;
  overflow: hidden;
}

.post-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 右侧内容样式 */
.sidebar-right {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.community-section,
.hot-post-section {
  background-color: #fff;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.community-section h3,
.hot-post-section h3 {
  font-size: 16px;
  margin-bottom: 15px;
  color: #333;
  font-weight: bold;
}

.community-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.community-item {
  display: flex;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
}

.community-item:last-child {
  border-bottom: none;
}

.community-logo {
  width: 40px;
  height: 40px;
  margin-right: 10px;
}

.community-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 4px;
}

.community-info {
  flex: 1;
}

.community-name {
  font-weight: 500;
  font-size: 14px;
  margin-bottom: 4px;
}

.community-desc {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.community-stats {
  font-size: 12px;
  color: #666;
}

.community-action {
  display: flex;
  align-items: center;
}

.hot-post-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hot-post-item {
  padding: 8px 0;
}

.hot-post-title {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 6px;
  line-height: 1.5;
  cursor: pointer;
}

.hot-post-title:hover {
  color: #1890ff;
}

.hot-post-meta {
  font-size: 12px;
  color: #999;
  display: flex;
  gap: 10px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .community-content {
    grid-template-columns: 200px 1fr;
  }

  .sidebar-right {
    display: none;
  }
}

@media (max-width: 768px) {
  .community-content {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: none;
  }

  .header-left {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .search-box {
    margin-left: 0;
  }
}

.highlight {
  color: #ff4d4f;
  font-weight: bold;
  background-color: rgba(255, 77, 79, 0.1);
  padding: 0 2px;
  border-radius: 2px;
}

/* 提交按钮样式 */
:deep(.submit-button) {
  background: linear-gradient(135deg, #ff8e53 0%, #ff6b6b 100%);
  border: none;
  color: white;
  width: 150px;
  height: 40px;
  border-radius: 22px;
  font-size: 15px;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.2);
  transition: all 0.3s ease;
}

:deep(.submit-button:hover) {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(255, 107, 107, 0.3);
}

:deep(.submit-button:active) {
  transform: translateY(1px);
}
</style>
