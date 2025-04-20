<template>
  <a-modal
    title="批量续租"
    :visible="visible"
    width="800px"
    @ok="handleSubmit"
    @cancel="handleClose"
  >
    <a-form layout="vertical">
      <!-- 批量操作面板 -->
      <a-collapse :defaultActiveKey="['1']" :bordered="false">
        <a-collapse-panel key="1" header="选中的租赁记录（3条）">
          <!-- 精简的列表展示 -->
          <div class="lease-list">
            <div v-for="(item, index) in selectedLeases" :key="item.id" class="lease-item">
              <div class="lease-info">
                <span class="lease-id">#{{ item.id }}</span>
                <span class="lease-name">{{ item.name }}</span>
                <span class="lease-date">当前到期日：{{ item.expireDate }}</span>
              </div>
              <a-button
                type="link"
                @click="handleRemove(item)"
                class="remove-btn"
              >
                移除
              </a-button>
            </div>
          </div>
        </a-collapse-panel>
      </a-collapse>

      <!-- 日期设置区域 -->
      <div class="date-setting">
        <a-radio-group
          v-model:value="dateMode"
          class="mode-selector"
          @change="handleModeChange"
        >
          <a-radio-button value="uniform">统一设置</a-radio-button>
          <a-radio-button value="separate">分别设置</a-radio-button>
        </a-radio-group>

        <!-- 统一日期设置 -->
        <div v-if="dateMode === 'uniform'" class="uniform-date">
          <a-form-item
            label="统一续租日期"
            :required="true"
            :validateStatus="uniformDateStatus"
            :help="uniformDateHelp"
          >
            <a-date-picker
              v-model:value="uniformDate"
              format="YYYY-MM-DD"
              class="full-width"
            />
          </a-form-item>
        </div>

        <!-- 分别日期设置 -->
        <div v-else class="separate-dates">
          <a-table
            :columns="columns"
            :dataSource="selectedLeases"
            :pagination="false"
            size="small"
            bordered
          >
            <template #expireDate="{ record }">
              {{ record.expireDate }}
            </template>
            <template #newDate="{ record, index }">
                <a-date-picker
                  v-model="separateDates[index]"
                  format="YYYY-MM-DD"
                  class="full-width"
                />
            </template>

          </a-table>
        </div>
      </div>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';

// const props = defineProps<{
//   visible: boolean;
//   selectedLeases: Array<{ id: number; name: string; expireDate: string }>;
// }>();
//
// const emit = defineEmits<{
//   (e: 'remove', item: { id: number; name: string; expireDate: string }): void;
//   (e: 'submit', result: Array<{ id: number; name: string; expireDate: string; newDate: string | null }>): void;
//   (e: 'close'): void;
// }>();

const dateMode = ref('uniform'); // 日期设置模式
const uniformDate = ref(null);    // 统一日期
const visible = ref(true);
const separateDates = ref([]);   // 分别日期数组
const selectedLeases = ref([
  {
  id: 1,
  name: 'wgz',
  expireDate: null
},
  {
    id: 1,
    name: 'wgz',
    expireDate: null
  },
  {
    id: 1,
    name: 'wgz',
    expireDate: null
  }
])

const columns = [
  {
    title: '租赁项',
    dataIndex: 'name',
    width: '35%'
  },
  {
    title: '原到期日',
    dataIndex: 'expireDate',
    width: '35%',
    slots: { customRender: 'expireDate' }
  },
  {
    title: '新到期日',
    dataIndex: 'newDate',
    width: '35%',
    slots: { customRender: 'newDate' }
  }
];

const uniformDateStatus = computed(() => {
  return separateDates.value ? '' : 'error';
});

const uniformDateHelp = computed(() => {
  return uniformDate.value ? '' : '请选择续租日期';
});

watch(() => selectedLeases, (newVal) => {
  // 初始化分别日期数组
  separateDates.value = newVal.value.map(() => null);
}, { immediate: true });

const handleModeChange = () => {
  // 切换模式时清空已有选择
  console.log(dateMode.value)
  uniformDate.value = null;
  separateDates.value = selectedLeases.value.map(() => null);
};

const handleRemove = (item: { id: number; name: string; expireDate: string }) => {
  emit('remove', item);
};

const handleSubmit = () => {
  // visible.value = false
  if (dateMode.value === 'uniform' && !uniformDate.value) {
    this.$message.error('请先选择续租日期');
    return;
  }

  if (dateMode.value === 'separate') {
    if (separateDates.value.some(date => !date)) {
      this.$message.error('请为所有项选择续租日期');
      return;
    }
  }

  const result = selectedLeases.value.map((item, index) => ({
    ...item,
    newDate: dateMode.value === 'uniform'
      ? uniformDate.value
      : separateDates.value[index]
  }));

  handleClose(result);
};

const handleClose = () => {
  uniformDate.value = null;
  visible.value = false;
};
</script>


<!--<template>-->
<!--  <div>火速开发中...</div>-->
<!--</template>-->

<!--<script setup lang="ts">-->
<!--import { onMounted } from 'vue'-->
<!--import { useRouter } from 'vue-router'-->
<!--import { useLoginUserStore } from '@/stores/useLoginUserStore'-->

<!--const router = useRouter()-->
<!--const loginUserStore = useLoginUserStore()-->

<!--onMounted(() => {-->
<!--  // Redirect to login if not logged in-->
<!--  if (!loginUserStore.loginUser.id) {-->
<!--    router.replace({-->
<!--      path: '/user/login',-->
<!--      query: { redirect: '/message-center' },-->
<!--    })-->
<!--  }-->
<!--})-->
<!--</script>-->
