<template>
    <div v-if="!isLoading" :style="{ '--print-font-size': `${fontSize}px` }" class="print-container">

        <!-- Панель управления (Кнопка печати + Кнопки шрифта) -->
        <div class="no-print controls-panel">
            <div class="zoom-controls">
                <span class="lg">Шрифт печати: <b>{{ fontSize }}px</b></span>
                <button class="zoom-btn" @click="changeFontSize(-1)">-</button>
                <button class="zoom-btn" @click="changeFontSize(1)">+</button>
                <button class="zoom-btn reset-btn" @click="fontSize = DEFAULT_FONT_SIZE">Сброс</button>
            </div>

            <button class="print-btn" @click="handlePrint">Распечатать сменное задание</button>
        </div>

        <!-- Кнопка, которая не пойдет на печать -->
        <!--<button class="no-print print-btn" @click="handlePrint">Распечатать сменное задание</button>-->

        <header class="report-header mb-2">
            <div class="text-[14px]">
                <h1>Сменное задание участка Сборки: <span class="font-semibold">Резка Бортов ППУ</span></h1>
                <h1>Дата сменного задания: <span class="font-semibold">{{ actionAt }}</span></h1>
                <h1>Заявка: <span class="font-semibold">{{ taskTitle }}</span></h1>
                <p>Дата печати: <span class="font-semibold">{{ new Date().toLocaleString() }}</span></p>
                <!--<p>Дата печати: <span class="font-semibold">{{ formatDateInFullFormat(new Date().toDateString()) }}</span></p>-->
            </div>
        </header>

        <table class="production-table">
            <thead>
            <tr>
                <th rowspan="2">#</th>
                <th rowspan="2">Тип</th>
                <th rowspan="2">Размер</th>
                <th rowspan="2">Модель</th>
                <th rowspan="2">Кол-во</th>
                <th rowspan="2">Уменьш.</th>
                <th rowspan="2">Высота борт.</th>
                <th rowspan="2">Ширина борт.</th>
                <template v-if="isUnionTask">
                    <th class="data-td" rowspan="2">Заявка</th>
                </template>

                <th
                    v-for="(material, idx) of printData?.materials"
                    :key="idx"
                    colspan="2"
                >
                    {{ material.name }}
                </th>
            </tr>
            <tr>
                <template v-for="(material, idx) of printData?.materials" :key="`sub-${idx}`">
                    <th>Бока</th>
                    <th>Торцы</th>
                </template>
            </tr>
            </thead>

            <tbody v-for="(group, idx) of printData?.groups" :key="idx" class="group-section">

            <!-- __ Группа Группировки-->
            <tr class="group-header">
                <td :colspan="groupColSpan">{{
                        `${idx + 1}. Группа №${group.group.group_number}: "${group.group.name}" (${getGroupAmount(group)} шт.)`
                    }}
                </td>
            </tr>

            <!-- __ Данные по модели -->
            <tr v-for="(line, index) of group.group_lines" :key="index">
                <td class="data-td">{{ index + 1 }}</td>
                <td class="data-td">{{ line.order_line.model.model_type }}</td>
                <td class="data-td">{{ getOrderLineSize(line.order_line) }}</td>
                <td>{{ line.order_line.model.name_report }}</td>
                <td class="data-td">{{ line.order_line.amount }}</td>
                <td class="data-td">{{ line.order_line.model.size_decrease ?? '' }}</td>
                <td class="data-td">{{ line.order_line.model.side_height ?? '' }}</td>
                <td class="data-td">{{ line.order_line.model.side_width ?? '' }}</td>

                <!-- __ Название Заявки -->
                <template v-if="isUnionTask">
                    <td class="data-td">{{ line.order_line.order_title }}</td>
                </template>

                <!-- __ Данные по Бортам -->
                <template
                    v-for="(materials, matIdx) of line.materials_array"
                    :key="matIdx"
                >
                    <template v-if="materials === null">
                        <td></td>
                        <td></td>
                    </template>
                    <template v-else>
                        <td class="data-td whitespace-pre-line">{{ getMaterialDisplayText(materials, ASSEMBLE_FOAM_DETAIL_TYPE_SIDE) }}</td>
                        <td class="data-td whitespace-pre-line">{{ getMaterialDisplayText(materials, ASSEMBLE_FOAM_DETAIL_TYPE_TOR) }}</td>
                    </template>
                </template>

                <!--&lt;!&ndash;<td class="time-cell">{{ time(line) }}</td>&ndash;&gt;-->
                <!--<td class="empty-cell"></td>-->
            </tr>

            <!-- __ Итого по группе -->
            <tr>
                <td :colspan="DEFAULT_COL_SPAN + Number(isUnionTask)" class="text-right font-bold">Итого по группе:</td>
                <template v-for="(material, idxGroup) of printData?.materials" :key="`sub-${idxGroup}`">
                    <td class="data-td whitespace-pre-line">{{ getMaterialTotalDisplayText_Group(group, idxGroup, ASSEMBLE_FOAM_DETAIL_TYPE_SIDE) }}</td>
                    <td class="data-td whitespace-pre-line">{{ getMaterialTotalDisplayText_Group(group, idxGroup, ASSEMBLE_FOAM_DETAIL_TYPE_TOR) }}</td>
                </template>
            </tr>

            <!-- __ Итого по СЗ -->
            <template v-if="printData?.groups.length === idx + 1">
                <tr>
                    <td :colspan="DEFAULT_COL_SPAN + Number(isUnionTask)" class="text-right font-bold">Итого по СЗ:</td>
                    <template v-for="(material, idxTotal) of printData?.materials" :key="`total-${idxTotal}`">
                        <td class="data-td whitespace-pre-line">{{ getMaterialTotalDisplayText(idxTotal, ASSEMBLE_FOAM_DETAIL_TYPE_SIDE) }}</td>
                        <td class="data-td whitespace-pre-line">{{ getMaterialTotalDisplayText(idxTotal, ASSEMBLE_FOAM_DETAIL_TYPE_TOR) }}</td>
                    </template>
                </tr>
            </template>

            </tbody>

        </table>

        <!-- __ Суммарная информация -->
        <header class="report-header mb-2 mt-5">
            <div class="text-[14px]">
                <h1 class="font-bold">Суммарная информация</h1>
            </div>
        </header>

        <table class="production-table">
            <thead>
            <tr>
                <th>ППУ</th>
                <th>Код</th>
                <th>Кол-во, шт.</th>
                <th>Расход, кг</th>
                <th>Отход, кг</th>
                <th>Общий расход, кг</th>
                <th>Объем, м³</th>
                <th>Кол-во куб., шт.</th>
            </tr>
            </thead>

            <tbody>

            <!-- __ Данные по ППУ -->
            <tr
                v-for="(agg, idx) of aggregator"
                :key="idx"
            >
                <td class="data-td">{{ agg.name }}</td>
                <td class="data-td">{{ agg.code_1c }}</td>
                <td class="data-td">{{ agg.pics }}</td>
                <td class="data-td">{{ agg.expense_kg.toFixed(2) }}</td>
                <td class="data-td">{{ agg.rest_kg.toFixed(2) }}</td>
                <td class="data-td font-bold">{{ agg.total_kg.toFixed(2) }}</td>
                <td class="data-td">{{ agg.volume.toFixed(2) }}</td>
                <td class="data-td">{{ agg.cube.toFixed(2) }}</td>
            </tr>

            </tbody>

        </table>

    </div>
</template>


<script lang="ts" setup>
import type { IAssemblyTaskLineSector, IMatrixManufactureGroup, IMatrixManufactureTask } from '@/types'

import { onMounted, ref, computed } from 'vue'

import { TASK_TO_PRINT_KEY, TASK_TO_PRINT_META_KEY } from '@/app/constants/common.ts'
import { ASSEMBLE_FOAM_DETAIL_TYPE_SIDE, ASSEMBLE_FOAM_DETAIL_TYPE_TOR, UNION_TASK_ID } from '@/app/constants/assembly.ts'

import { formatDateInFullFormat, /*formatTimeInFullFormat*, formatTimeWithLeadingZeros*/ } from '@/app/helpers/helpers_date'
import { getFoamDensityByName, getFoamWidthByName, getOrderLineSize, getPrintTaskTitle, getSectorSize } from '@/app/helpers/manufacture/helpers_assembly.ts'

interface ITotalAggs {
    pics: number
    expense_kg: number
    rest_kg: number
    total_kg: number
    volume: number
    cube: number
    name: string
    code_1c: string
}

const printData = ref<IMatrixManufactureTask>() // массив строк для печати
const metaData  = ref<Record<string, string>>({})
// const time = (line: ICuttingTaskLine) => getTimeString(line, true).replaceAll('.', '')

const isLoading = ref(true)

// __ Состояние размера шрифта для печати (по умолчанию 9px)
const DEFAULT_FONT_SIZE = 7

const DEFAULT_COL_SPAN = 8

const fontSize = ref(DEFAULT_FONT_SIZE)

const actionAt    = computed(() => formatDateInFullFormat(metaData.value?.action_at))
const isUnionTask = computed(() => printData.value?.task.id === UNION_TASK_ID)
const taskTitle   = computed(() => getPrintTaskTitle(printData.value, isUnionTask.value))

// __ Агрегаторы
const aggregator = computed<ITotalAggs[]>(() => {

    const aggs: ITotalAggs[] = []

    printData.value?.materials.forEach((material, idx) => {
        let pics       = 0
        let expense_kg = 0
        let total_kg   = 0
        let rest_kg    = 0

        printData.value?.groups.forEach(group => {
            group.group_lines.forEach(line => {
                if (line.materials_array[idx]) {
                    line.materials_array[idx].forEach(sector => {
                        pics += sector.amount
                        expense_kg += sector.expense
                        rest_kg += sector.rest
                        total_kg += sector.total
                    })
                }
            })
        })

        const foamDensity = getFoamDensityByName(material.name)
        const volume      = foamDensity ? total_kg / foamDensity : 0

        const foamBlockWidth = getFoamWidthByName(material.name)
        const cube           = foamBlockWidth ? volume / (2 * 1.25 * foamBlockWidth) : 0

        const agg: ITotalAggs = {
            pics,
            expense_kg,
            rest_kg,
            total_kg,
            volume,
            cube,
            name   : material.name,
            code_1c: material.code_1c,
        }

        aggs[idx] = agg
    })

    return aggs
})

// __ Форматирование таблицы (1 столбец под название Заявки)
const groupColSpan = computed(() => (printData.value?.materials.length || 0) * 2 + DEFAULT_COL_SPAN + (isUnionTask.value ? 1 : 0))

// __ Общее колтчество изделий в группе
const getGroupAmount = (group: IMatrixManufactureGroup) => {
    return group.group_lines.reduce((acc, line) => acc + line.order_line.amount, 0)
}

// __ Надпись в самой ячейке
const getMaterialDisplayText = (materials: IAssemblyTaskLineSector[], detailType: typeof ASSEMBLE_FOAM_DETAIL_TYPE_SIDE | typeof ASSEMBLE_FOAM_DETAIL_TYPE_TOR) => {
    let result: string = ''
    materials.forEach(sector => {
        if (sector.detail_type === detailType) {
            result += `${getSectorSize(sector)} - ${sector.amount} шт.\n `
        }
    })
    return result.trim()
}


// __ Вспомогательная, для подсчета Итого
const getMemMap = (
    group: IMatrixManufactureGroup,
    idx: number, // индекс материала
    detailType: typeof ASSEMBLE_FOAM_DETAIL_TYPE_SIDE | typeof ASSEMBLE_FOAM_DETAIL_TYPE_TOR
) => {
    const memMap = new Map<string, number>()

    group.group_lines.forEach(line => {
        if (line.materials_array[idx]) {
            line.materials_array[idx].forEach(sector => {
                if (sector.detail_type === detailType) {

                    const sectorSize = getSectorSize(sector)
                    if (!memMap.has(sectorSize)) {
                        memMap.set(sectorSize, sector.amount)
                    } else {
                        const amount = memMap.get(sectorSize) || 0
                        memMap.set(sectorSize, amount + sector.amount)
                    }
                }

            })
        }
    })

    return memMap
}

// __ Итого по группе
const getMaterialTotalDisplayText_Group = (
    group: IMatrixManufactureGroup,
    idx: number, // индекс материала
    detailType: typeof ASSEMBLE_FOAM_DETAIL_TYPE_SIDE | typeof ASSEMBLE_FOAM_DETAIL_TYPE_TOR
) => {
    const memMap = getMemMap(group, idx, detailType)

    let result: string = ''
    memMap.forEach((amount, size) => {
        result += `${size} - ${amount} шт.\n`
    })

    return result.trim()
}


// __ Итого по СЗ
const getMaterialTotalDisplayText = (
    idx: number, // индекс материала
    detailType: typeof ASSEMBLE_FOAM_DETAIL_TYPE_SIDE | typeof ASSEMBLE_FOAM_DETAIL_TYPE_TOR
) => {

    const resultMemMap = new Map<string, number>()
    printData.value?.groups.forEach(group => {
        const memMap = getMemMap(group, idx, detailType)
        memMap.forEach((amount, size) => {
            if (!resultMemMap.has(size)) {
                resultMemMap.set(size, amount)
            } else {
                const memAmount = resultMemMap.get(size) || 0
                resultMemMap.set(size, memAmount + amount)
            }
        })
    })

    let result: string = ''
    resultMemMap.forEach((amount, size) => {
        result += `${size} - ${amount} шт.\n`
    })

    return result.trim()
}

// Функция изменения размера
const changeFontSize = (delta: number) => {
    // elementCounter = 1
    // groupCounter   = 1

    const newSize = fontSize.value + delta
    if (newSize >= 5 && newSize <= 20) {
        fontSize.value = newSize
    }
}


const handlePrint = () => {
    window.print()
}

onMounted(() => {
    // elementCounter = 1
    // groupCounter   = 1

    const data = localStorage.getItem(TASK_TO_PRINT_KEY)
    if (data) {
        printData.value = JSON.parse(data)              // Загружаем в Store или локальную переменную
        localStorage.removeItem(TASK_TO_PRINT_KEY)      // СРАЗУ УДАЛЯЕМ, чтобы не висело мертвым грузом
    }

    const meta = localStorage.getItem(TASK_TO_PRINT_META_KEY)
    if (meta) {
        metaData.value = JSON.parse(meta)
        localStorage.removeItem(TASK_TO_PRINT_META_KEY)
    }

    console.log('printData: ', printData.value)
    console.log('metaData: ', metaData.value)

    isLoading.value = false
})

</script>


<style scoped>

/* Стили для панели управления кнопками */
.controls-panel {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 20px;
}

.zoom-controls {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #f1f2f6;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 14px;
}

.zoom-btn {
    width: 28px;
    height: 28px;
    background: #ffffff;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-weight: bold;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

.zoom-btn:hover {
    background: #e4e4e4;
}

.reset-btn {
    width: auto;
    padding: 0 8px;
    font-weight: normal;
    font-size: 12px;
}

/* Стили для экрана */
.print-container {
    padding: 20px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: #333;
    --print-font-size: 15px; /* <--- Добавь эту строку */
}

.print-btn {
    margin-bottom: 20px;
    padding: 10px 20px;
    background: #4a90e2;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.production-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 11px;
}

.production-table th {
    background: #4a69bd;
    color: white;
    padding: 8px;
    border: 1px solid #ddd;
    text-align: center;
}

.production-table td {
    padding: 4px 7px;
    border: 1px solid #ccc;
}

.group-header {
    /*@apply text-sm;*/
    background: #f1f2f6;
    font-weight: bold;
}

.time-cell {
    background: #ff4757;
    color: white;
    font-weight: bold;
    text-align: center;
}

.empty-cell {
    width: 80px; /* Место для подписи ручкой */
}

.data-td {
    text-align: center;
}


/* МАГИЯ ПЕЧАТИ */
@media print {
    .group-header {
        font-size: 1.15em !important;
    }

    .no-print {
        display: none !important;
    }

    .print-container {
        padding: 0;
    }

    /* Использование переменной размера шрифта */
    .production-table {
        font-size: var(--print-font-size, 15px) !important;
    }

    .production-table th,
    .production-table td {
        padding: 2px 4px !important;
    }

    .production-table th {
        background: #eee !important;
        color: black !important;
    }

    .time-cell {
        background: transparent !important;
        color: black !important;
        border: 2px solid red !important;
    }

    tr {
        page-break-inside: avoid;
    }

    @page {
        margin: 1cm;
        size: landscape;
        /*size: portrait;*/
    }
}
</style>
