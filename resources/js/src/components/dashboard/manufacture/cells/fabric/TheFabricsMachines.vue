<template>
    <div v-if="!isLoading" class="ml-2 mt-2">

        <!-- __ Шапка таблицы -->
        <div class="sticky top-0 flex p-1 mb-1 bg-blue-200 border-2 rounded-lg border-blue-700 max-w-fit">

            <!-- __ Код СМ (id) -->
            <div>
                <AppLabelMultilineTSWrapper :render-object="render.id"/>
                <AppInputTextTSWrapper v-model="idFilter" :render-object="render.id"/>
            </div>

            <!-- __ Название СМ -->
            <div>
                <AppLabelMultilineTSWrapper :render-object="render.name"/>
                <AppInputTextTSWrapper v-model="nameFilter" :render-object="render.name"/>
            </div>

            <!-- __ Сокращенное название СМ -->
            <div>
                <AppLabelMultilineTSWrapper :render-object="render.shortName"/>
                <AppInputTextTSWrapper v-model="shortNameFilter" :render-object="render.shortName"/>
            </div>

            <!-- __ Статус СМ -->
            <div>
                <AppLabelMultilineTSWrapper :render-object="render.active"/>
                <!--<AppInputTextTSWrapper v-model="activeFilter" :render-object="render.active"/>-->
            </div>

            <!-- __ Изменить статус СМ -->
            <div>
                <AppLabelMultilineTSWrapper :render-object="render.activeChange"/>
            </div>

            <!-- __ Описание СМ -->
            <div>
                <AppLabelMultilineTSWrapper :render-object="render.description"/>
                <AppInputTextTSWrapper v-model="descriptionFilter" :render-object="render.description"/>
            </div>

            <div>
                <div class="flex">
                    <!-- __ + Стегальная Машина -->
                    <router-link :to="{ name: 'manufacture.cell.fabrics.machines.create' }">
                        <AppLabelMultiLineTS
                            :text="['➕', 'СМ']"
                            align="center"
                            class="cursor-pointer"
                            rounded="4"
                            text-size="mini"
                            type="warning"
                            width="w-[50px]"
                        />
                    </router-link>

                </div>
                <!-- __ Сброс фильтров -->
                <div class="mt-[6px]">
                    <AppLabelTS
                        id="filters-reset"
                        align="center"
                        class="cursor-pointer"
                        height="h-[29px]"
                        rounded="4"
                        text="Сброс"
                        text-size="mini"
                        type="orange"
                        width="w-[50px]"
                        @click="resetFilters"
                    />
                </div>
            </div>

        </div>


        <!-- __ Сами данные -->
        <div class="p-1 mb-1 bg-blue-100 border-2 rounded-lg border-blue-600 max-w-fit">

            <div v-for="fabricMachine of fabricsMachinesRender" :key="fabricMachine.id" class="flex">

                <!-- __ Код СМ (id) -->
                <!-- __ id -->
                <AppLabelTSWrapper :arg="fabricMachine" :render-object="render.id"/>

                <!-- __ Название СМ -->
                <AppLabelTSWrapper :arg="fabricMachine" :render-object="render.name"/>

                <!-- __ Сокращенное название СМ -->
                <AppLabelTSWrapper :arg="fabricMachine" :render-object="render.shortName"/>

                <!-- __ Статус СМ -->
                <AppLabelTSWrapper :arg="fabricMachine" :render-object="render.active"/>

                <!-- __ Изменить статус СМ -->
                <AppLabelTSWrapper
                    :arg="fabricMachine"
                    :render-object="render.activeChange"
                    @dblclick="toggleStatus(fabricMachine)"
                />

                <!-- __ Описание СМ -->
                <AppLabelTSWrapper :arg="fabricMachine" :render-object="render.description"/>

                <!-- __ Удалить -->
                <AppLabelTS
                    v-if="CAN_DELETE"
                    align="center"
                    rounded="4"
                    text="🗑️"
                    text-size="mini"
                    type="danger"
                    width="w-[50px]"
                    @click="deleteMachine(fabricMachine)"
                />

                <!-- __ Редактировать -->
                <router-link :to="{name: 'manufacture.cell.fabrics.machines.edit', params: {id: fabricMachine.id}}">
                    <AppLabelTS
                        v-if="CAN_EDIT"
                        align="center"
                        rounded="4"
                        text="✏️"
                        text-size="mini"
                        type="warning"
                        width="w-[50px]"
                    />
                </router-link>
            </div>

        </div>

    </div>

    <!-- __ Модальное окно для сообщений -->
    <AppModalAsyncMultilineTS
        ref="appModalAsyncMultilineTS"
        :align="modalInfoAlign"
        :mode="modalInfoMode"
        :text="modalInfoText"
        :type="modalInfoType"
        width="w-[600px]"
    />

</template>

<script lang="ts" setup>
import { reactive, ref, onMounted, computed } from 'vue'
import type { IColorTypes, IFabricMachine, IRenderData } from '@/types'

import { useFabricsStore } from '@/stores/FabricsStore.js'

import AppLabelMultilineTSWrapper
    from '@/components/dashboard/manufacture/cells/components/AppLabelMultilineTSWrapper.vue'
import AppLabelTSWrapper from '@/components/dashboard/manufacture/cells/components/AppLabelTSWrapper.vue'
import AppInputTextTSWrapper from '@/components/dashboard/manufacture/cells/components/AppInputTextTSWrapper.vue'

// __ Loader
import { useLoading } from 'vue-loading-overlay'
import { loaderHandler } from '@/app/helpers/helpers_render.ts'

import AppModalAsyncMultilineTS from '@/components/ui/modals/AppModalAsyncMultilineTS.vue'
import { checkCRUD } from '@/app/helpers/helpers_checks.ts'
import AppLabelTS from '@/components/ui/labels/AppLabelTS.vue'
import AppLabelMultiLineTS from '@/components/ui/labels/AppLabelMultiLineTS.vue'


const fabricsStore = useFabricsStore()

const CAN_DELETE = false
const CAN_EDIT   = true

const isLoading = ref(true)

// __ Переменные
const fabricsMachines = ref<IFabricMachine[]>([])

// __ Получаем список всех стегальных машин
const getFabricsMachines = async () => {
    const machines: IFabricMachine[] = await fabricsStore.getFabricsMachines()
    return machines.filter(machine => machine.id !== 0).sort((a, b) => a.id - b.id) // сортируем по id, без id == 0
}

// __ Тип для модального окна Сообщений
const modalInfoType            = ref<IColorTypes>('danger')
const modalInfoText            = ref<string | string[]>('')
const modalInfoMode            = ref<'inform' | 'confirm'>('confirm')
const modalInfoAlign           = ref<'left' | 'right' | 'center'>('center')
const appModalAsyncMultilineTS = ref<InstanceType<typeof AppModalAsyncMultilineTS> | null>(null) // Получаем ссылку на модальное окно с асинхронной функцией

// __ Объект отображения данных
const DEFAULT_HEIGHT   = 'h-[30px]'
const HEADER_TYPE      = 'primary'
const DATA_TYPE        = 'primary'
const DEFAULT_TYPE     = 'dark'
const HEADER_TEXT_SIZE = 'mini'
const DATA_TEXT_SIZE   = 'mini'
const HEADER_ALIGN     = 'center'
// const DATA_ALIGN           = 'left'

const render: IRenderData = reactive({
    id          : {
        header        : ['Код', 'CM'],
        width         : 'w-[60px]',
        height        : DEFAULT_HEIGHT,
        show          : true,
        headerType    : () => HEADER_TYPE,
        dataType      : () => DATA_TYPE,
        type          : () => DEFAULT_TYPE,
        headerTextSize: HEADER_TEXT_SIZE,
        dataTextSize  : DATA_TEXT_SIZE,
        headerAlign   : HEADER_ALIGN,
        dataAlign     : 'center',
        title         : 'ID стегальной машины',
        placeholder   : '🔍id...',
        data          : (fabricMachine) => fabricMachine.id.toString(),
    },
    name        : {
        header        : ['Название', 'CM'],
        width         : 'w-[120px]',
        height        : DEFAULT_HEIGHT,
        show          : true,
        headerType    : () => HEADER_TYPE,
        dataType      : () => DATA_TYPE,
        type          : () => DEFAULT_TYPE,
        headerTextSize: HEADER_TEXT_SIZE,
        dataTextSize  : DATA_TEXT_SIZE,
        headerAlign   : HEADER_ALIGN,
        dataAlign     : 'center',
        title         : 'Название стегальной машины',
        placeholder   : '🔍Название...',
        data          : (fabricMachine) => fabricMachine.name,
    },
    shortName   : {
        header        : ['Сокращенное', 'название CM'],
        width         : 'w-[120px]',
        height        : DEFAULT_HEIGHT,
        show          : true,
        headerType    : () => HEADER_TYPE,
        dataType      : () => DATA_TYPE,
        type          : () => DEFAULT_TYPE,
        headerTextSize: HEADER_TEXT_SIZE,
        dataTextSize  : DATA_TEXT_SIZE,
        headerAlign   : HEADER_ALIGN,
        dataAlign     : 'center',
        title         : 'Сокращенное название стегальной машины',
        placeholder   : '🔍Сокр. назв...',
        data          : (fabricMachine) => fabricMachine.short_name,
    },
    active      : {
        header        : ['Статус', 'CM'],
        width         : 'w-[130px]',
        height        : DEFAULT_HEIGHT,
        show          : true,
        headerType    : () => HEADER_TYPE,
        dataType      : () => DATA_TYPE,
        type          : (fabricMachine) => fabricMachine.active ? 'success' : 'danger',
        headerTextSize: HEADER_TEXT_SIZE,
        dataTextSize  : DATA_TEXT_SIZE,
        headerAlign   : HEADER_ALIGN,
        dataAlign     : 'center',
        title         : 'Статус стегальной машины',
        placeholder   : '🔍Сокр. назв...',
        data          : (fabricMachine) => fabricMachine.active ? 'Активная' : 'Не активная',
        // data          : (fabricMachine) => fabricMachine.active ? '✓' : '✗',
    },
    activeChange: {
        header        : ['Изменить', 'статус СМ'],
        width         : 'w-[130px]',
        height        : DEFAULT_HEIGHT,
        show          : true,
        headerType    : () => HEADER_TYPE,
        dataType      : () => DATA_TYPE,
        type          : (fabricMachine) => !fabricMachine.active ? 'success' : 'danger',
        headerTextSize: HEADER_TEXT_SIZE,
        dataTextSize  : DATA_TEXT_SIZE,
        headerAlign   : HEADER_ALIGN,
        dataAlign     : 'center',
        title         : 'Изменить статус стегальной машины',
        placeholder   : '🔍Статус',
        class         : 'cursor-pointer',
        data          : (fabricMachine) => fabricMachine.active ? 'Сделать неактивной' : 'Сделать активной'
        // data          : (fabricMachine) => fabricMachine.active ? '✓' : '✗',
    },
    description : {
        header        : ['Описание', 'CM'],
        width         : 'w-[300px]',
        height        : DEFAULT_HEIGHT,
        show          : true,
        headerType    : () => HEADER_TYPE,
        dataType      : () => DATA_TYPE,
        type          : () => DEFAULT_TYPE,
        headerTextSize: HEADER_TEXT_SIZE,
        dataTextSize  : DATA_TEXT_SIZE,
        headerAlign   : HEADER_ALIGN,
        dataAlign     : 'center',
        title         : 'Изменить статус стегальной машины',
        placeholder   : '🔍Описание...',
        data          : (fabricMachine) => fabricMachine.description ?? '',
        // data          : (fabricMachine) => fabricMachine.active ? '✓' : '✗',
    },
})


// __ Фильтры
const idFilter          = ref('')
const nameFilter        = ref('')
const shortNameFilter   = ref('')
const descriptionFilter = ref('')
// const activeFilter      = ref(1)


// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// !!! ---                 Ошибки                      !!!
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// __ Показываем сообщение об ошибке
async function showError(error: string | string[] | null = null) {
    modalInfoType.value = 'danger'
    modalInfoMode.value = 'inform'

    let renderError = ['Упс! Что-то пошло не так!', 'Ошибка при обработке запроса!']
    if (typeof error === 'string' && error.length > 0) {
        renderError = [error]
    } else if (Array.isArray(error) && error.length > 0) {
        renderError = error
    }

    modalInfoText.value  = renderError
    modalInfoAlign.value = 'center'
    await appModalAsyncMultilineTS.value!.show()
}


// __ Изменение статуса стегальной машины
const toggleStatus = async (fabricMachine: IFabricMachine) => {
    modalInfoMode.value  = 'confirm'
    modalInfoAlign.value = 'center'

    if (fabricMachine.active) {
        modalInfoType.value = 'danger'
        modalInfoText.value = [
            'Предупреждение!',
            'Все записи в незавершенных сменных заданиях',
            'связанные с этой стегальной машиной будут удалены!',
            'Сделать статус стегальной машины неактивным?'
        ]

    } else {
        modalInfoType.value = 'primary'
        modalInfoText.value = [
            'Сделать статус машины активным?'
        ]
    }

    const result = await appModalAsyncMultilineTS.value!.show()

    if (result) {
        fabricMachine.active = !fabricMachine.active
        const res            = await fabricsStore.setFabricsMachineStatusById(fabricMachine.id, fabricMachine.active)
        // console.log(res)

        if (!checkCRUD(res)) {
            await showError()
        }
    }
}


// __ Удаление Стегальной Машины
const deleteMachine = async (fabricMachine: IFabricMachine) => {
    console.log('deleteMachine: ', fabricMachine)
}


// __ Обнуляем фильтры
const resetFilters = () => {
    idFilter.value          = ''
    nameFilter.value        = ''
    shortNameFilter.value   = ''
    descriptionFilter.value = ''
}

// __ Реализация фильтров
const fabricsMachinesRender = computed<IFabricMachine[]>(() => {
    const idSearch          = idFilter.value.trim().toLowerCase()
    const nameSearch        = nameFilter.value.trim().toLowerCase()
    const shortNameSearch   = shortNameFilter.value.trim().toLowerCase()
    const descriptionSearch = descriptionFilter.value.trim().toLowerCase()

    return fabricsMachines.value.filter(machine => {
        const matchId          = !idSearch || machine.id.toString().toLowerCase().includes(idSearch)
        const matchName        = !nameSearch || machine.name.toLowerCase().includes(nameSearch)
        const matchShortName   = !shortNameSearch || (machine.short_name ?? '').toLowerCase().includes(shortNameSearch)
        const matchDescription = !descriptionSearch || (machine.description ?? '').toLowerCase().includes(descriptionSearch)

        return matchId && matchName && matchShortName && matchDescription
    })
})

onMounted(async () => {
    isLoading.value      = true
    const loadingService = useLoading()
    await loaderHandler(
        loadingService,
        async () => {
            fabricsMachines.value = await getFabricsMachines()
            console.log('fabricsMachines: ', fabricsMachines.value)

        },
        undefined,
        // false,
    )

    isLoading.value = false
})


</script>

<style scoped>

</style>
