<template>
    <div class="flex py-[3px]">

        <!-- __ № п/п -->
        <AppLabelTS
            :align="DEFAULT_ALIGN"
            :rounded="DEFAULT_ROUNDED"
            :text-size="DEFAULT_TEXT_SIZE"
            :type="getPositionBySort(sortPosition)"
            :width="renderData.position.width"
            class="field"
            text="#"
            title="Click - Сортировка по Порядку"
            @click="emits('sortByField', 'position')"
        />

        <!-- __ Название Блока -->
        <AppLabelTS
            :align="DEFAULT_ALIGN"
            :rounded="DEFAULT_ROUNDED"
            :text="'Модель' + getSortIcon(sortName)"
            :text-size="DEFAULT_TEXT_SIZE"
            :type="getPositionBySort(sortName)"
            :width="renderData.model.width"
            class="field"
            title="Click - Сортировка по Названию Блока"
            @click="emits('sortByField', 'name_report')"
        />

        <!-- __ Количество -->
        <AppLabelTS
            :align="DEFAULT_ALIGN"
            :rounded="DEFAULT_ROUNDED"
            :text-size="DEFAULT_TEXT_SIZE"
            :type="getPositionBySort(sortAmount)"
            :width="renderData.amount.width"
            class="field"
            text="шт."
            title="Click - Сортировка по Количеству"
            @click="emits('sortByField', 'amount')"
        />

        <!-- __ Площадь -->
        <AppLabelTS
            :align="DEFAULT_ALIGN"
            :rounded="DEFAULT_ROUNDED"
            :text-size="DEFAULT_TEXT_SIZE"
            :type="getPositionBySort(sortSquare)"
            :width="renderData.square.width"
            class="field"
            text="S, m2"
            title="Click - Сортировка по Площади"
            @click="emits('sortByField', 'square')"
        />

        <!-- __ Трудозатраты -->
        <AppLabelTS
            :align="DEFAULT_ALIGN"
            :rounded="DEFAULT_ROUNDED"
            :text="'Тр-ты' + getSortIcon(sortTime)"
            :text-size="DEFAULT_TEXT_SIZE"
            :type="getPositionBySort(sortTime)"
            :width="renderData.time.width"
            class="field"
            title="Click - Сортировка по Трудозатратам"
            @click="emits('sortByField', 'time')"
        />

        <!-- __ Линия 1 -->
        <AppLabelTS
            :align="DEFAULT_ALIGN"
            :rounded="DEFAULT_ROUNDED"
            :text-size="DEFAULT_TEXT_SIZE"
            :type="getPositionBySort(sortTable_1)"
            :width="renderData.line.width"
            class="field"
            text="1"
            @click="emits('sortByField', BLOCK_MANUF_LINES.LINE_1)"
        />

        <!-- __ Линия 2 -->
        <AppLabelTS
            :align="DEFAULT_ALIGN"
            :rounded="DEFAULT_ROUNDED"
            :text-size="DEFAULT_TEXT_SIZE"
            :type="getPositionBySort(sortTable_2)"
            :width="renderData.line.width"
            class="field"
            text="2"
            @click="emits('sortByField', BLOCK_MANUF_LINES.LINE_2)"
        />

        <!-- __ Линия 3 -->
        <AppLabelTS
            :align="DEFAULT_ALIGN"
            :rounded="DEFAULT_ROUNDED"
            :text-size="DEFAULT_TEXT_SIZE"
            :type="getPositionBySort(sortTable_3)"
            :width="renderData.line.width"
            class="field"
            text="3"
            @click="emits('sortByField', BLOCK_MANUF_LINES.LINE_3)"
        />

        <!-- __ Неопознанные -->
        <AppLabelTS
            :align="DEFAULT_ALIGN"
            :rounded="DEFAULT_ROUNDED"
            :text-size="DEFAULT_TEXT_SIZE"
            :type="getPositionBySort(sortTable_0)"
            :width="renderData.line.width"
            class="field"
            text="??"
            @click="emits('sortByField', BLOCK_MANUF_LINES.LINE_1)"
        />


    </div>

</template>

<script lang="ts" setup>
import type { ICuttingLinesPanel, ICuttingTaskCardSort } from '@/types'
import type {
    IRenderCuttingLineData
} from '@/components/dashboard/manufacture/cells/cutting/cutting_components/cutting_manage/ManageTaskCard.vue'

import AppLabelTS from '@/components/ui/labels/AppLabelTS.vue'
import { BLOCK_MANUF_LINES } from '@/app/constants/blocks.ts'


interface IProps {
    renderData: IRenderCuttingLineData
    panel: ICuttingLinesPanel
    activePanel: ICuttingLinesPanel
    showComments?: boolean,
    showDetails?: boolean,
    sortPosition?: ICuttingTaskCardSort
    sortName?: ICuttingTaskCardSort
    sortTextile?: ICuttingTaskCardSort
    sortKant?: ICuttingTaskCardSort
    sortTkch?: ICuttingTaskCardSort
    sortAmount?: ICuttingTaskCardSort
    sortSquare?: ICuttingTaskCardSort
    sortTime?: ICuttingTaskCardSort
    sortSize?: ICuttingTaskCardSort
    sortTable_1?: ICuttingTaskCardSort
    sortTable_2?: ICuttingTaskCardSort
    sortTable_3?: ICuttingTaskCardSort
    sortTable_0?: ICuttingTaskCardSort
    sortDetail?: ICuttingTaskCardSort
    sortMachine?: ICuttingTaskCardSort
}

const props = withDefaults(defineProps<IProps>(), {
    showComments: false,
    showDetails : false,
    sortPosition: 'none',
    sortName    : 'none',
    sortTextile : 'none',
    sortKant    : 'none',
    sortTkch    : 'none',
    sortAmount  : 'none',
    sortSquare  : 'none',
    sortTime    : 'none',
    sortSize    : 'none',
    sortTable_1 : 'none',
    sortTable_2 : 'none',
    sortTable_3 : 'none',
    sortTable_0 : 'none',
    sortDetail  : 'none',
    sortMachine : 'none',
})


const emits = defineEmits<{
    (e: 'sortByField', field: string): void
    (e: 'sortBySize'): void
}>()

const DEFAULT_ALIGN     = 'center'
const DEFAULT_TEXT_SIZE = 'micro'
const DEFAULT_ROUNDED   = '4'
const DEFAULT_TYPE      = 'primary'
const SORT_BY_ASC_TYPE  = 'info'
const SORT_BY_DESC_TYPE = 'indigo'


// __ Получаем тип в зависимости от направления сортировки
const getPositionBySort = (sort: ICuttingTaskCardSort) => {
    if (props.panel !== props.activePanel) return DEFAULT_TYPE
    if (sort === 'none') return DEFAULT_TYPE
    if (sort === 'asc') return SORT_BY_ASC_TYPE
    if (sort === 'desc') return SORT_BY_DESC_TYPE
}


// __ Получаем иконку направления сортировки
const getSortIcon = (sort: ICuttingTaskCardSort) => {
    if (props.panel !== props.activePanel) return ''
    if (sort === 'none') return ''
    if (sort === 'asc') return '▲'
    if (sort === 'desc') return '▼'
}
</script>

<style scoped>
.field {
    @apply cursor-pointer;
}
</style>
