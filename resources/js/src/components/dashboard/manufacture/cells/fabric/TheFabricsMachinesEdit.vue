<template>
    <div v-if="!isLoading" :key="updateKey" class="m-2 p-2 w-max-fit">

        <form @submit.prevent="formSubmit">

            <div class="border-2 rounded-lg border-slate-400 p-2 size-fit">

                <!-- __ Название СМ -->
                <AppInputTextTS
                    id="name"
                    v-model:textValue.trim="v$.name.$model as unknown as string"
                    :errors="v$.name.$errors"
                    :width="FIELD_WIDTH_LABEL"
                    label="Название"
                    mode="text"
                    placeholder="Название Стегальной машины..."
                />

                <!-- __ Сокращенное Название СМ -->
                <AppInputTextTS
                    id="name"
                    v-model:textValue.trim="v$.shortName.$model as unknown as string"
                    :errors="v$.shortName.$errors"
                    :width="FIELD_WIDTH_LABEL"
                    label="Название"
                    mode="text"
                    placeholder="Сокращенное название Стегальной машины..."
                />

                <!-- __ Актуальность -->
                <div class="mt-5"></div>
                <AppCheckboxTSReactive
                    id="active"
                    :checkboxData="activeCheckboxData"
                    :width="FIELD_WIDTH_CHECK_BOX"
                    dir="horizontal"
                    inputType="radio"
                    legend="Актуальность записи"
                    type="secondary"
                    @checked="activeCheckedHandler"
                />

                <!-- __ Описание Блока -->
                <AppInputTextAreaSimpleTS
                    id="description"
                    v-model:text-value.trim="v$.description.$model as unknown as string"
                    :value="v$.description.$model"
                    :width="FIELD_WIDTH_LABEL"
                    label="Описание Стегальной машины"
                    placeholder="Заполните описание..."
                />

                <!-- __ К списку -->
                <div class="m-3 mt-5 flex justify-between">
                    <router-link :to="{ name: 'manufacture.cell.fabrics.machines' }">
                        <AppInputButton
                            id="returnButton"
                            func="button"
                            title="К списку СМ"
                            width="w-[230px]"
                        />
                    </router-link>

                    <!-- __ Сохранить -->
                    <AppInputButton
                        id="submitButton"
                        :type="isFormCorrect ? 'success' : 'danger'"
                        func="submit"
                        title="Сохранить"
                        width="w-[230px]"
                    />
                </div>

            </div>

        </form>

    </div>

    <!-- __ Модальное окно для сообщений -->
    <AppModalAsyncMultiline
        ref="appModalAsyncMultiline"
        :mode="modalInfoMode"
        :text="modalInfoText"
        :type="modalInfoType"
    />

    <AppCallout
        :show="calloutShow"
        :text="calloutMessage"
        :type="calloutType"
        @toggleShow="calloutHandler"
    />

</template>

<script lang="ts" setup>
import type {
    IFabricMachine,
    ICheckboxData,
    ICheckboxDataItem,
    IColorTypes,
} from '@/types'

import { computed, onMounted, ref, watch } from 'vue'

import { useRoute, useRouter } from 'vue-router'

import { useVuelidate } from '@vuelidate/core'
import { helpers, minLength, required, /*maxLength, minValue, numeric, integer*/ } from '@vuelidate/validators'

import { useFabricsStore } from '@/stores/FabricsStore'

import { FABRIC_MACHINE_DRAFT } from '@/app/constants/fabrics.ts'

import { checkCRUD } from '@/app/helpers/helpers_checks.ts'

import AppInputButton from '@/components/ui/inputs/AppInputButton.vue'
import AppInputTextAreaSimpleTS from '@/components/ui/inputs/AppInputTextAreaSimpleTS.vue'
import AppInputTextTS from '@/components/ui/inputs/AppInputTextTS.vue'
import AppCallout from '@/components/ui/callouts/AppCallout.vue'
import AppModalAsyncMultiline from '@/components/ui/modals/AppModalAsyncMultiline.vue'
import AppCheckboxTSReactive from '@/components/ui/checkboxes/AppCheckboxTSReactive.vue'

// import AppModalAsyncSelectTS from '@/components/ui/modals/AppModalAsyncSelectTS.vue'
// import AppInputNumberSimpleTS from '@/components/ui/inputs/AppInputNumberSimpleTS.vue'
// import AppCheckboxTS from '@/components/ui/checkboxes/AppCheckboxTS.vue'


const fabricsStore = useFabricsStore()

const route  = useRoute()
const router = useRouter()

const updateKey = 0

const FIELD_WIDTH_LABEL     = 'w-[600px]'
const FIELD_WIDTH_CHECK_BOX = 'w-[600px]'

const isLoading     = ref(false)
const isFormCorrect = ref(false)
const editMode      = ref(false)         // определяем режим работы формы (редактирование или создание)
let paramId: number = -1

const calloutShow    = ref(false)       // состояние окна
const confirmClick   = ref(false)       // определяем для вывода этого callout
const calloutMessage = ref('')          // определяем показываемое сообщение
const calloutType    = ref('danger')    // определяем тип callout
const calloutHandler = () => setInterval(() => (confirmClick.value = false), 5000)

// __ Тип для модального окна Сообщений
const modalInfoType          = ref<IColorTypes>('danger')
const modalInfoText          = ref<string | string[]>('')
const modalInfoMode          = ref<'inform' | 'confirm'>('confirm')
const appModalAsyncMultiline = ref<InstanceType<typeof AppModalAsyncMultiline> | null>(null)


// __ Подготавливаем переменные
const fabricMachine = ref<IFabricMachine>(FABRIC_MACHINE_DRAFT)


// __ Подгружаем данные по коллекции, если мы в режиме редактирования
const loadEntity = async (paramId: number) => {
    if (editMode.value) {
        fabricMachine.value = await fabricsStore.getFabricsMachineById(paramId) as IFabricMachine
    } else {
        fabricMachine.value = JSON.parse(JSON.stringify(FABRIC_MACHINE_DRAFT))
    }
}

// __ Определяем объекты валидации
const name        = ref('')
const shortName   = ref('')
const active      = ref(true)
const description = ref('')

// __ Заполняем объекты валидации
const fillData = () => {
    name.value        = fabricMachine.value.name
    shortName.value   = fabricMachine.value.short_name
    active.value      = fabricMachine.value.active
    description.value = fabricMachine.value.description ?? ''
}

// __ Определяем объект валидации
const verify = {
    name,
    shortName,
    description,
}

// __ Определяем правила валидации
const MIN_NAME_LENGTH  = 5
const REQUIRED_MESSAGE = 'Поле обязательно для заполнения'

const rules = {
    name       : {
        $autoDirty: true,
        required  : helpers.withMessage(REQUIRED_MESSAGE, required),
        minLength : helpers.withMessage(
            `Минимальная длина названия - ${MIN_NAME_LENGTH} символов`,
            minLength(MIN_NAME_LENGTH),
        ),
    },
    shortName  : {
        $autoDirty: true,
        required  : helpers.withMessage(REQUIRED_MESSAGE, required),
        minLength : helpers.withMessage(
            `Минимальная длина названия - ${MIN_NAME_LENGTH} символов`,
            minLength(MIN_NAME_LENGTH),
        ),
    },
    description: {},
}

// __ Оборачиваем в объект
const v$ = useVuelidate(rules, verify)

// __ Заполняем селекты данными
const activeCheckboxData = computed<ICheckboxData>(() => ({
    name: 'activity',
    data: [
        { id: 1, name: 'Активная', checked: active.value },
        { id: 2, name: 'Архив', checked: !active.value },
    ],
}))


// __ Обработчик чекбокса на active
const activeCheckedHandler = (data: ICheckboxDataItem | ICheckboxDataItem[]) => {
    if (!Array.isArray(data)) {
        fabricMachine.value.active = data.id === 1
        active.value               = fabricMachine.value.active
    }
}

// __ Показываем сообщение об ошибке
// const showError = async (error: string | null = null) => {
//     modalInfoType.value = 'danger'
//     modalInfoMode.value = 'inform'
//     modalInfoText.value = error ? [error] : ['Упс! Что-то пошло не так!', 'Ошибка при обработке запроса!']
//     await appModalAsyncMultiline.value!.show()
// }


// __ Отправка формы
const formSubmit = async () => {

    isFormCorrect.value = await v$.value.$validate() // валидируем всю форму
    if (!isFormCorrect.value) return // это показатель ошибки

    fabricMachine.value.name        = name.value
    fabricMachine.value.short_name  = shortName.value
    fabricMachine.value.active      = active.value
    fabricMachine.value.description = description.value

    console.log('fabricMachine.value', fabricMachine.value)

    let result

    if (!editMode.value) {
        result = await fabricsStore.createFabricMachine(fabricMachine.value)
    } else {
        result = await fabricsStore.updateFabricMachine(fabricMachine.value)
    }

    if (checkCRUD(result.data)) {
        calloutMessage.value = result.payload
        calloutType.value    = 'success'
    } else {
        // await showError()
        calloutMessage.value = result.error
        calloutType.value    = 'danger'
    }

    confirmClick.value = true   // подтверждаем клик
    calloutShow.value  = true   // показываем callout
    calloutHandler()            // запускаем таймер на скрытие callout
}

watch([
    () => shortName,
    () => name,
    () => length,
    () => description,
], async () => {
    isFormCorrect.value = await v$.value.$validate() // валидируем всю форму
}, { deep: true, immediate: true })

// __ Запускаем сразу валидацию формы
onMounted(async () => {
    // warn: Порядок важен!
    isLoading.value = true

    fabricMachine.value = JSON.parse(JSON.stringify(FABRIC_MACHINE_DRAFT))

    await router.isReady().then(() => {
        paramId        = route.params.id as unknown as number
        editMode.value = route.meta.mode === 'edit' // определяем режим работы формы (редактирование или создание)
    })

    await Promise.all([
        loadEntity(paramId),
    ])

    // await loadEntity(paramId)

    fillData()

    v$.value.$touch()
    isFormCorrect.value = await v$.value.$validate() // валидируем всю форму
    isLoading.value     = false

    // console.log('editMode.value: ', editMode.value)
})

</script>

<style scoped>
.input-wrapper {
    display: inline-block; /* Чтобы обертка была по размеру инпута */
}

.disabled-input {
    /* Важно: заставляем курсор игнорировать инпут,
       тогда клик уйдет на .input-wrapper */
    pointer-events: none;
    cursor: pointer;
}
</style>
