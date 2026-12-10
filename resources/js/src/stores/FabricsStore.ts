// @ts-nocheck
// __ Хранилище для заказов

import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'

// import { log } from '@/app/helpers/helpers'

import { FABRIC_MACHINES } from '@/app/constants/fabrics.js'

import { jwtGet, jwtPost, jwtDelete, jwtUpdate, jwtPut, jwtPut_, jwtPatch } from '@/app/utils/jwt_api'
import type { IColorTypes, IFabricMachine } from '@/types'
import { getFabricMachineKeyById } from '@/app/helpers/manufacture/helpers_fabric'
// import { openNewTab } from '@/app/helpers/helpers_service'

// import axios from 'axios'

// __ Отладка
const DEBUG = true

// __Устанавливаем глобальные переменные
const API_PREFIX                      = '/api/v1/'                                           // Префикс API
const URL_FABRICS                     = 'fabrics/'                                          // URL для получения списка ПС
const URL_FABRIC                      = 'fabric/'                                            // URL для получения ПС
const URL_FABRICS_BETWEEN_TUNING_TIME = 'fabrics/tuning/time'           // URL для получения времени переналадки между ПС

const URL_FABRICS_MACHINES           = 'fabrics/machines/'                        // URL для получения списка Стегальных Машин
const URL_FABRICS_MACHINE            = 'fabrics/machine/'                          // URL для получения Стегальной Машины
const URL_FABRICS_MACHINE_SET_ACTIVE = 'fabrics/machine/set/active/'    // URL для переключения активности Стегальной Машины

const URL_FABRICS_UPLOAD = 'fabrics/upload/'                            // URL для загрузки ПС с диска
const URL_FABRIC_DELETE  = 'fabrics/delete/'                             // URL для удаления ПС

const URL_FABRICS_PICTURE         = 'fabrics/picture/'                          // URL для получения рисунка ПС (/ в конце обязателен!)
const URL_FABRICS_PICTURE_BY_NAME = 'fabrics/picture-name/'             // URL для получения рисунка ПС по имени (/ в конце обязателен!)
const URL_FABRICS_PICTURES        = 'fabrics/pictures'                         // URL для получения списка рисунков ПС
const URL_FABRICS_PICTURES_UPDATE = 'fabrics/pictures/update/'          // URL для обновления списка рисунков ПС
const URL_FABRICS_PICTURES_CREATE = 'fabrics/pictures/create/'          // URL для создания нового рисунка ПС
const URL_FABRICS_PICTURES_UPLOAD = 'fabrics/pictures/upload/'          // URL для загрузки рисунков ПС с диска

const URL_FABRICS_PICTURE_SCHEMAS = 'fabrics/pictures/schemas/'         // URL для получения списка схем рисунков ПС

const URL_FABRICS_ORDERS            = 'fabrics/orders/'                            // URL для получения списка заказов для ПС
const URL_FABRICS_ORDERS_ORDER      = 'fabrics/orders/order/save'            // URL для сохранения порядка списка заказов для ПС
const URL_FABRICS_ORDERS_UPLOAD     = 'fabrics/orders/upload/'              // URL для загрузки расхода ПС с диска из отчета 1С СВПМ
const URL_FABRICS_ORDERS_CLOSE      = 'fabrics/orders/close/'                // URL для закрытия заказа
const URL_FABRICS_ORDERS_SET_ACTIVE = 'fabrics/orders/set/active/'      // URL для переключения активности заказа
// const URL_FABRIC_ORDERS_DELETE = 'fabrics/order/delete/'                // URL для удаления заказа

const URL_FABRIC_TASKS               = 'fabrics/tasks/'                               // URL для получения списка СЗ для ПС
const URL_FABRIC_TASKS_LAST_DONE     = 'fabrics/tasks/last/done/'           // URL для получения последнего выполненного СЗ
const URL_FABRIC_TASKS_CREATE        = 'fabrics/tasks/create/'                 // URL для получения создания или обновления СЗ для ПС
const URL_FABRIC_TASKS_STATUS_CHANGE = 'fabrics/tasks/status/change/'   // URL для получения создания или обновления СЗ для ПС

const URL_FABRIC_TASKS_CONTEXT                = 'fabrics/tasks/context/'               // URL для получения контекста СЗ, созданного ОПП (FabricTaskContext)
const URL_FABRIC_TASKS_CONTEXT_ROLL_ADD       =
          'fabrics/tasks/context/add/roll'                                    // URL для создания рулона контекста СЗ, созданного ОПП (FabricTaskContext)
const URL_FABRIC_TASKS_CONTEXT_DELETE         = 'fabrics/tasks/context/delete/' // URL для удаления рулона из СЗ, созданного ОПП (FabricTaskContext)
const URL_FABRIC_TASKS_CONTEXT_EXPENSE_CREATE =
          'fabrics/tasks/context/expense/create/'                             // URL для создания СЗ, для ОПП (FabricTaskContext)
const URL_FABRIC_TASKS_CONTEXT_GET_NOT_DONE   =
          'fabrics/tasks/context/not-done/'                                   // URL для получения СЗ, созданного ОПП (FabricTaskContext), где статус СЗ у FabricTask - не "Выполнен"
const URL_FABRIC_TASKS_CONTEXT_CHANGE_ORDER   =
          'fabrics/tasks/context/change-order/'                               // URL для изменения порядка СЗ, созданного ОПП (FabricTaskContext)
const URL_FABRIC_TASKS_CONTEXT_OPTIMIZE       =
          'fabrics/tasks/context/optimize'                                    // URL для оптимизации порядка СЗ, созданного ОПП (FabricTaskContext)


const URL_FABRIC_TASKS_WORKERS_UPDATE = 'fabrics/tasks/workers/update/' // URL для обновления списка сотрудников на СЗ

const URL_FABRIC_TASKS_EXECUTING      = 'fabrics/tasks/executing/'           // URL для получения списка выполняемых СЗ
const URL_FABRIC_TASKS_NOT_DONE_TASKS = 'fabrics/tasks/not-done/'       // URL для получения списка невыполненных СЗ'
const URL_FABRIC_TASKS_CLOSE          = 'fabrics/tasks/close/'                   // URL для закрытия СЗ

const URL_FABRIC_TASKS_EXECUTE_ROLL_UPDATE =
          'fabrics/tasks/execute/roll/update/'                                // URL для обновления выполняемого рулона (FabricTaskContext)
const URL_FABRIC_TASKS_EXECUTE_ROLL_ADD    =
          'fabrics/tasks/execute/roll/add/'                                   // URL для добавления нового выполняемого рулона

const URL_FABRIC_TASKS_EXECUTE_ROLL_SET_REGISTERED =
          'fabrics/tasks/execute/roll/registered/'                            // URL для регистрации рулона в 1С
const URL_FABRIC_TASKS_EXECUTE_ROLL_SET_MOVED      =
          'fabrics/tasks/execute/roll/moved/'                                 // URL для перемещения рулона на закрой
const URL_FABRIC_TASKS_EXECUTE_SAVE_ROLLS_ORDER    =
          'fabrics/tasks/execute/save/rolls/order/'                           // URL для изменения порядка выполняемых рулонов в СЗ
const URL_FABRIC_TASKS_ROLL_UPDATE_COMMENT         =
          '/fabrics/tasks/roll/update/comment/'                               // URL для обновления комментария к рулону
const URL_FABRIC_TASKS_EXECUTE_ROLL_LAST           =
          '/fabrics/tasks/execute/roll/last'                                  // URL для получения последнего выполненого рулона предыдущего СЗ


const URL_FABRIC_TASKS_ROLLS_GET_DONE             = 'fabrics/tasks/rolls/done/'     // URL для получения всех выполненных рулонов
const URL_FABRIC_TASKS_ROLLS_GET_NOT_MOVED_TO_CUT =
          'fabrics/tasks/rolls/done/'                                         // URL для получения всех выполненных рулонов

const URL_FABRIC_TEAM_NUMBER = 'fabrics/tasks/team/number/'             // URL для получения номера смены

const URL_FABRIC_BUFFER_UPDATE        = 'fabrics/buffer/update/'               // URL для обновления буфера ПС
const URL_FABRIC_AVERAGE_LENGTH_GET   = 'fabric/average/length/'          // URL для получения среднего метража ткани ПС
const URL_FABRIC_PICTURES_TUNING_TIME =
          'fabrics/pictures/tuning/time/'                                     // URL для получения времени переналадки рисунков ПС
const URL_FABRIC_PICTURE_TUNING_TIME  =
          'fabrics/pic/tuning/time'                                           // URL для получения времени переналадки между рисунками ПС

const URL_FABRIC_TASK_COMMENT_UPDATE = 'fabrics/tasks/comment/update/'  // URL для обновления комментария к СЗ на данной СМ

// URL для получения времени переналадки рисунков ПС


export const useFabricsStore = defineStore('fabrics', () => {


    // attract: Список ПС, которые получили к отображению
    let fabricsCashe            = []
    let fabricsMemory           = []
    // const ordersShowTest = ref('123')
    const fabricsCasheIsChanged = ref(false)

    // __ Маячок того, что в данный момент происходит редактирование какого-то ПС рулона
    const globalEditMode = ref(false)       // Начальное значение - режим просмотра

    // __ Маячок выбора режима доступности ПС - Основные или Все доступные
    const globalFabricsMode = ref(true)    // Начальное значение - основные

    // __ Стегальные Машины
    let fabricMachinesCache: IFabricMachine[] = []


    // attract: Массив с трудозатратами по СЗ
    /*
    interface ProductivityMap<T> {
        [key: string]: T[];
    }

    const globalTaskProductivity: ProductivityMap<number> = reactive({
        [FABRIC_MACHINES.AMERICAN.TITLE]: [],
        [FABRIC_MACHINES.GERMAN.TITLE]: [],
        [FABRIC_MACHINES.CHINA.TITLE]: [],
        [FABRIC_MACHINES.KOREAN.TITLE]: [],
    })
    */

    /**
     * @typedef {Object.<string, {isTuning: boolean, time: number}[]> IGlobalProductivity
     * @type {IGlobalProductivity}
     */


    /**
     * @type {IGlobalProductivity}
     */
    const globalTaskProductivity = reactive({})

    // const globalTaskProductivity = reactive({
    //     [FABRIC_MACHINES.AMERICAN.TITLE]: [],
    //     [FABRIC_MACHINES.GERMAN.TITLE]  : [],
    //     [FABRIC_MACHINES.CHINA.TITLE]   : [],
    //     [FABRIC_MACHINES.KOREAN.TITLE]  : [],
    // })


    // __ Сброс глобального массива трудозатрат СЗ
    const clearTaskGlobalProductivity = () => {

        // __ Формируем динамические преременные, которые зависят от кол-ва СМ
        const taskProductivity = fabricMachinesCache.reduce((acc, machine) => {
            acc[getFabricMachineKeyById(machine.id)] = []
            return acc
        }, {})

        for (const key of Object.keys(globalTaskProductivity) as ITabKey[]) {
            delete globalTaskProductivity[key]
        }
        Object.assign(globalTaskProductivity, taskProductivity)

        // globalTaskProductivity[FABRIC_MACHINES.AMERICAN.TITLE] = []
        // globalTaskProductivity[FABRIC_MACHINES.GERMAN.TITLE]   = []
        // globalTaskProductivity[FABRIC_MACHINES.CHINA.TITLE]    = []
        // globalTaskProductivity[FABRIC_MACHINES.KOREAN.TITLE]   = []
    }

    // info: Блок для обмена информацией между модулями с элементами управления СЗ и самим данными по СЗ

    // attract: Массив с активными рулонами на каждой стегальной машине
    const globalActiveRolls = reactive({
        [FABRIC_MACHINES.AMERICAN.TITLE]: null,
        [FABRIC_MACHINES.GERMAN.TITLE]  : null,
        [FABRIC_MACHINES.CHINA.TITLE]   : null,
        [FABRIC_MACHINES.KOREAN.TITLE]  : null,
    })


    // attract: Переменная-флаг нажатия кнопки "Начать выполнение" рулона
    const globalStartExecuteRoll = ref(false)

    // attract: Переменная-флаг нажатия кнопки "Приостановить выполнение" рулона
    const globalPauseExecuteRoll = ref(false)

    // attract: Переменная-флаг нажатия кнопки "Возобновить выполнение" рулона
    const globalResumeExecuteRoll = ref(false)

    // attract: Переменная-флаг нажатия кнопки "Закончить выполнение" рулона
    const globalFinishExecuteRoll = ref(false)

    // attract: Переменная-флаг, которая определяет, какая инфа отображается в элементе выполнения рулонов (полная или сокращенная)
    const globalExecuteRollsInfo = ref(true)

    // attract: Переменная-флаг нажатия кнопки "Переходящий рулон"
    const globalExecuteMarkRollRolling = ref(false)

    // attract: Переменная-флаг нажатия кнопки "Невыполнено"
    const globalExecuteMarkRollFalse       = ref(false)               // маяк кнопки
    const globalExecuteMarkRollFalseReason = ref('')            // причина невыполненного рулона

    // attract: Переменная-флаг нажатия кнопки "Отменено"
    const globalExecuteMarkRollCancel       = ref(false)              // маяк кнопки
    const globalExecuteMarkRollCancelReason = ref('')           // причина отмененного рулона

    // attract: Переменная-флаг нажатия кнопки "Добавить рулон"
    const globalExecuteRollAdd       = ref(false)                     // маяк кнопки
    const globalExecuteRollAddReason = ref('')                  // причина добавленного рулона
    const globalExecuteRollAddData   = ref(0)                     // объект добавленного рулона

    // attract: Переменная-флаг нажатия кнопки "Изменить метраж ткани" рулона
    const globalExecuteRollChangeTextile       = ref(false)
    const globalExecuteRollChangeTextileLength = ref(0)         // новая длина рулона

    // attract: Переменная-флаг нажатия кнопки "Изменить комментарий" рулона
    const globalExecuteRollChangeDescription     = ref(false)
    const globalExecuteRollChangeDescriptionText = ref('')      // текст комментария

    // attract: Переменная для хранения данных для select для учета ответственного за стегание рулона
    const globalSelectWorkers    = ref({})                   // для отображения рабочих в самом выполняемом рулоне
    const globalSelectWorkerId   = ref(0)                         // для записи id ответственного
    const globalSelectWorkerFlag = ref(false)                   // маяк селекта

    // attract: Переменная-флаг, которая определяет, были ли изменения в календаре СЗ
    const globalCalendarChangeFlag = ref(false)

    // attract: Переменная-флаг, которая определяет, были ли изменения в порядке СЗ на этапе формирования
    const globalOrderManageChangeFlag = ref(false)

    // attract: Переменная-флаг, которая определяет, были ли изменения в порядке СЗ на этапе выполнения
    const globalOrderExecuteChangeFlag   = ref(false)
    const globalOrderExecuteChangeReason = ref('')              // причина изменения порядка

    // __ Переменная-флаг, которая определяет, загружается ли контекст в моменте
    const globalOrderContextIsLoading = ref(false)

    // __ Кэш с временем переналадки рисунков ПС
    /**
     * @type {Object.<string, ITimeContext>}
     */
    const tuningTimeCache = {}


    // __ Массив с индексами рулонов, которые уже есть в СЗ, для того, чтобы исключить их из выбора при создании СЗ
    /** @type {import('vue').Ref<number[]>} */
    const globalRollsIndexes = ref([])
    // let globalRollsIndexes = reactive([])


    // info----------------------------------------------------------------------------------------


    // __ Получаем с API список ПС
    /**
     * @param {boolean | null} active
     * @param active
     */
    const getFabrics = async (active = null) => {

        const result       = await jwtGet(URL_FABRICS, { active })
        fabricsCashe.value = result.fabrics             // кэшируем
        // console.log('store', result)

        return result.fabrics // все возвращается через Resource с ключем data
    }

    // Attract: Получаем с API ПС по id
    const getFabricById = async (id) => {
        const result = await jwtGet(URL_FABRIC + id)
        console.log('store: getFabricById: ', result)
        return result.fabric
    }


    // Attract: Обновление ПС
    const updateFabric = async (fabric) => {
        const result = await jwtUpdate(URL_FABRIC, fabric)
        console.log('store: updateFabric: ', result)
        fabricsCashe = []
        return result
    }

    // Attract: Создание ПС
    const createFabric = async (fabric) => {
        const result = await jwtPost(URL_FABRIC, { data: fabric })
        console.log('store: createFabric: ', result)
        fabricsCashe = []
        return result
    }

    // Attract: Загрузка ПС на сервер
    // fileData - данные файла, отправляем в RAW формате
    const uploadFabrics = async (fileData) => {

        // console.log(fileData)

        const headers = {
            'Content-Type': 'application/json',
            // 'Content-Type': 'application/octet-stream',
            // 'Content-Type': 'multipart/form-data',
            // 'Content-Type': 'application/x-www-form-urlencoded',
        }

        const response = await jwtPost(URL_FABRICS_UPLOAD, fileData, headers)
        const result   = await response

        // openNewTab(result)

        // console.log(result)

        return result
    }

    //  Attract: Удаление ПС
    const deleteFabric = async (delFabricId = 0) => {
        if (delFabricId === 0) {
            return
        }

        const result = await jwtDelete(URL_FABRIC, { id: delFabricId })
        fabricsCashe = []
        return result
        // console.log(result)
    }


    // Attract: Загрузка ПС на сервер
    // fileData - данные файла, отправляем в RAW формате
    const uploadFabricsPictures = async (fileData) => {

        // console.log(fileData)

        const headers = {
            'Content-Type': 'application/json',
            // 'Content-Type': 'application/octet-stream',
            // 'Content-Type': 'multipart/form-data',
            // 'Content-Type': 'application/x-www-form-urlencoded',
        }

        const response = await jwtPost(URL_FABRICS_PICTURES_UPLOAD, fileData, headers)
        const result   = await response

        // openNewTab(result)

        // console.log(result)

        return result
    }


    // Attract: Получаем с API список Рисунков ПС
    const getFabricPictures = async () => {
        const result = await jwtGet(URL_FABRICS_PICTURES)

        console.log('store: getFabricPictures: ', result.data)

        return result.data
    }


    // Attract: Получаем с API Рисунок ПС по id
    const getFabricPictureById = async (id) => {
        const result = await jwtGet(URL_FABRICS_PICTURE + id)
        console.log('store: getFabricPictureById: ', result)
        return result.data
    }

    // __ Получаем с API Рисунок ПС по имени
    const getFabricPictureByName = async (name) => {
        const result = await jwtGet(URL_FABRICS_PICTURE_BY_NAME + name)
        console.log('store: getFabricPictureByName: ', result)
        return result.data
    }


    // __ Обновление Рисунка ПС
    const updateFabricPicture = async (fabricPicture) => {
        const result = await jwtPut(URL_FABRICS_PICTURES_UPDATE, fabricPicture)
        // const result = await jwtPut(URL_FABRICS_PICTURES_UPDATE, {data: fabricPicture})
        console.log('store: updateFabricPicture: ', result)
        return result.data
    }


    // __ Создание Рисунка ПС
    const createFabricPicture = async (fabricPicture) => {
        const result = await jwtPost(URL_FABRICS_PICTURES_CREATE, { data: fabricPicture })
        console.log('store: createFabricPicture: ', result)
        return result.data
    }


    // Attract: Получаем с API список Схем Рисунков ПС
    const getFabricPictureSchemas = async () => {
        const result = await jwtGet(URL_FABRICS_PICTURE_SCHEMAS)
        console.log('store: getFabricPictureSchemas: ', result)
        return result.data
    }


    // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    // !!! ---              Стегальные Машины                      !!!
    // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

    // __ Получаем с API список Стегальных машин
    const getFabricsMachines = async () => {
        if (fabricMachinesCache.length === 0) {
            const result        = await jwtGet(URL_FABRICS_MACHINES)
            fabricMachinesCache = result.machines
        }

        fabricMachinesCache = fabricMachinesCache.map(machine => {
            let machineType: IColorTypes
            switch (machine.id) {
                case 0:
                    machineType = FABRIC_MACHINES.UNKNOWN.TYPE
                    break
                case 1:
                    machineType = FABRIC_MACHINES.AMERICAN.TYPE
                    break
                case 2:
                    machineType = FABRIC_MACHINES.GERMAN.TYPE
                    break
                case 3:
                    machineType = FABRIC_MACHINES.CHINA.TYPE
                    break
                case 4:
                    machineType = FABRIC_MACHINES.KOREAN.TYPE
                    break
                default:
                    machineType = 'dark'
            }

            return {
                ...machine,
                machine: {
                    ID    : machine.id,
                    TITLE : getFabricMachineKeyById(machine.id),
                    NAME  : machine.short_name,
                    ORIGIN: machine.name,
                    INDEX : machine.name,
                    TYPE  : machineType,
                },
            }
        })

        if (fabricMachinesCache.length === 0) {
            if (DEBUG) console.log('FabricsStore: getFabricsMachines: ', fabricMachinesCache)

            // __ Формируем динамические преременные, которые зависят от кол-ва СМ
            const taskProductivity = fabricMachinesCache.reduce((acc, machine) => {
                acc[getFabricMachineKeyById(machine.id)] = []
                return acc
            }, {})

            Object.assign(globalTaskProductivity, taskProductivity)


        } else {
            if (DEBUG) console.log('FabricsStore: getFabricsMachines (cache): ', fabricMachinesCache)
        }

        return fabricMachinesCache
            .filter(machine => machine.id !== 0)
            .sort((a, b) => a.id - b.id) // сортируем по id, без id == 0
    }

    // __ Получаем с API Стегальную машину по id
    const getFabricsMachineById = async (id: number) => {
        const result = await jwtGet(URL_FABRICS_MACHINE + id)
        if (DEBUG) console.log('FabricsStore: getFabricsMachineById: ', result)
        return result.machine
    }

    // __ Меняем статус стегальной машины по id
    const setFabricsMachineStatusById = async (id: number, active: boolean) => {
        const result = await jwtPatch(URL_FABRICS_MACHINE_SET_ACTIVE, { id, active })
        if (DEBUG) console.log('FabricsStore: setFabricsMachineStatusById: ', result)
        return result
    }

    //  __ Создаем Стегальную Машину
    const createFabricMachine = async (fabricMachine: IFabricMachine) => {
        const result = await jwtPost(URL_FABRICS_MACHINE, fabricMachine)
        if (DEBUG) console.log('FabricsStore: createFabricMachine: ', result)
        return result
    }

    //  __ Обновляем Стегальную Машину
    const updateFabricMachine = async (fabricMachine: IFabricMachine) => {
        const result = await jwtPut_(URL_FABRICS_MACHINE, fabricMachine)
        if (DEBUG) console.log('FabricsStore: updateFabricMachine: ', result)
        return result
    }


    // __ Загрузка расхода ПС на сервер из отчета 1С - СВПМ
    // fileData - данные файла, отправляем в RAW формате
    const uploadFabricsOrders = async (fileData) => {

        // console.log(fileData)

        const headers = {
            'Content-Type': 'application/json',
            // 'Content-Type': 'application/octet-stream',
            // 'Content-Type': 'multipart/form-data',
            // 'Content-Type': 'application/x-www-form-urlencoded',
        }

        const response = await jwtPost(URL_FABRICS_ORDERS_UPLOAD, fileData, headers)
        const result   = await response

        // openNewTab(result)

        // console.log(result)

        return result
    }

    // attract: Получаем с API список ПС
    const getTasksByPeriod = async (params) => {

        const result = await jwtGet(URL_FABRIC_TASKS, params)
        // console.log('store', result)
        // debugger
        return result.data                                  // все возвращается через Resource с ключем data
    }

    // attract: Получаем с API последнее закрытое (выполненное) СЗ
    const getLastDoneFabricTask = async () => {
        const result = await jwtGet(URL_FABRIC_TASKS_LAST_DONE)
        console.log('store', result)
        return result.data                                  // все возвращается через Resource с ключем data
    }

    // attract: Создание СЗ
    const createFabricTask = async (task) => {
        const result = await jwtPut(URL_FABRIC_TASKS_CREATE, { data: task })
        console.log('store', result)
        return result
    }

    // attract: Изменение статуса СЗ (именно для конкретной СМ)
    const changeFabricTaskStatus = async (task) => {
        const result = await jwtPatch(URL_FABRIC_TASKS_STATUS_CHANGE, { data: task })
        console.log('store', result)
        return result
    }

    // attract: Изменение статуса СЗ (для всех СМ - для дня)
    const changeFabricTaskDateStatus = async (task) => {
        const result = await jwtPatch(URL_FABRIC_TASKS_STATUS_CHANGE, { data: task })
        console.log('store', result)
        return result
    }

    // attract: Удаление рулона из СЗ по id созданного ОПП (FabricTaskContext)
    const deleteFabricTaskRollById = async (fabricTaskContextId = 0) => {
        if (fabricTaskContextId === 0) {
            return
        }

        const result = await jwtDelete(URL_FABRIC_TASKS_CONTEXT_DELETE, { id: fabricTaskContextId })
        console.log('store', result)
        return result
        // console.log(result)
    }

    // __ Получение СЗ, созданного ОПП (FabricTaskContext), где статус СЗ у FabricTask - не "Выполнен"
    const getFabricTaskContextNotDone = async () => {
        const result = await jwtGet(URL_FABRIC_TASKS_CONTEXT_GET_NOT_DONE)
        console.log('store: getFabricTaskContextNotDone:', result)
        return result.data
        // console.log(result)
    }


    // attract: Создание СЗ из расхода ПС для ОПП (FabricTaskContext)
    const createContextExpense = async (taskContextData) => {
        const result = await jwtPut(URL_FABRIC_TASKS_CONTEXT_EXPENSE_CREATE, { data: taskContextData })
        console.log('store: createContextExpense:', result)
        return result.data
        // console.log(result)
    }

    // __ Меняем порядок СЗ, созданного ОПП (FabricTaskContext)
    const changeContextOrder = async (taskId, machineId, contextData) => {
        const result = await jwtPut(URL_FABRIC_TASKS_CONTEXT_CHANGE_ORDER, {
            task   : taskId,
            machine: machineId,
            context: contextData
        })
        console.log('changeContextOrder: ', result)
        return result
    }

    // __ Получаем контекст СЗ, созданного ОПП (FabricTaskContext)
    const getOrderContext = async (taskId, machineId) => {
        const result = await jwtGet(URL_FABRIC_TASKS_CONTEXT, { task: taskId, machine: machineId })
        console.log('getOrderContext: ', result)
        return result.data
    }

    // __ Создаем рулон контекста СЗ, созданного ОПП (FabricTaskContext)
    const addOrderContextRoll = async (taskId, machineId, contextRoll) => {
        const result = await jwtPost(URL_FABRIC_TASKS_CONTEXT_ROLL_ADD, {
            task   : taskId,
            machine: machineId,
            roll   : contextRoll
        })
        console.log('addOrderContextRoll: ', result)
        return result.data
        // debugger
    }

    // __ Оптимизируем контекст СЗ, созданного ОПП (FabricTaskContext)
    // __ static - статистика выполнения операции
    const optimizeOrderContext = async (taskId: number, machineId: number, statistic = false) => {
        const addStatistic = statistic ? 1 : 0
        console.log(`${URL_FABRIC_TASKS_CONTEXT_OPTIMIZE}/${taskId}/${machineId}/${addStatistic}`)
        const result = await jwtGet(`${URL_FABRIC_TASKS_CONTEXT_OPTIMIZE}/${taskId}/${machineId}/${addStatistic}`)
        console.log('store: optimizeOrderContext: ', result)
        return result
    }

    // attract: Получаем с API номер смены по дате
    const getFabricTeamNumberByDate = async (date = null) => {
        const result = await jwtGet(URL_FABRIC_TEAM_NUMBER, { date })
        // console.log('store', result)
        return result.data                                  // все возвращается через Resource с ключем data
    }

    // attract: Обновление данных выполняемого рулона
    const updateExecuteRoll = async (rollData) => {
        // if (rollId === null) return
        // console.log('st_at', rollData.start_at.toISOString())
        // rollData.start_at = rollData.start_at.toLocaleString()
        const result = await jwtPut(URL_FABRIC_TASKS_EXECUTE_ROLL_UPDATE, { data: rollData })
        console.log('store', result)
        return result.data                                  // все возвращается через Resource с ключем data
    }


    // attract: Добавление нового выполняемого рулона
    const addExecuteRoll = async (rollData) => {
        const result = await jwtPost(URL_FABRIC_TASKS_EXECUTE_ROLL_ADD, { data: rollData })
        console.log('store: addExecuteRoll: ', result)
        return result.data                                  // все возвращается через Resource с ключем data
    }

    // __ Сохранение порядка выполняемых рулонов в СЗ
    const saveExecuteRollsOrder = async (rollsExec, reason = '') => {
        // const saveExecuteRollsOrder = async (taskId, machineId, rollsExec) => {
        //     const result = await jwtPost(URL_FABRIC_TASKS_EXECUTE_SAVE_ROLLS_ORDER, {
        //         task: taskId,
        //         machine: machineId,
        //         rolls: rollsExec
        //     })

        const result = await jwtPost(URL_FABRIC_TASKS_EXECUTE_SAVE_ROLLS_ORDER, { rolls: rollsExec, reason })

        console.log('store: saveExecuteRollsOrder: ', result)
        return result.data                                  // все возвращается через Resource с ключем data
    }


    // attract: Обновление списка сотрудников для дня СЗ
    const updateFabricTaskWorkers = async (taskId = 0, workerIds = []) => {
        console.log('debug: ', taskId, workerIds)
        const result = await jwtPut(URL_FABRIC_TASKS_WORKERS_UPDATE, { data: { task: taskId, workers: workerIds } })
        console.log('store: workers: ', result)
        return result.data                                  // все возвращается через Resource с ключем data
    }

    // Attract: Получаем с API список выполняемых СЗ до определенной даты
    // Descr: Если date = null, получаем весь список
    // Descr: Если date = '', получаем список до текущей даты
    // Descr: Если date = '05.05.2025', получаем список до даты '05.05.2025'
    const getFabricExecutingTasks = async (date = null) => {
        const result = await jwtGet(URL_FABRIC_TASKS_EXECUTING, { date })
        console.log('store: executing: ', result)
        return result.data                                  // все возвращается через Resource с ключем data
    }

    // Attract: Получаем с API список СЗ, у которых статус не "Выполнено" до определенной даты
    // Descr: Если date = null, получаем весь список
    // Descr: Если date = '', получаем список до текущей даты
    // Descr: Если date = '05.05.2025', получаем список до даты '05.05.2025'
    const getFabricNotDoneTasks = async (date = null) => {
        const result = await jwtGet(URL_FABRIC_TASKS_NOT_DONE_TASKS, { date })
        console.log('store: not-done: ', result)
        return result.data                                  // все возвращается через Resource с ключем data
    }

    // Attract: Закрываем СЗ по дате
    const closeFabricTasks = async (date = null) => {
        const result = await jwtGet(URL_FABRIC_TASKS_CLOSE, { date })
        console.log('store: task-close: ', result)
        return result.data                                  // все возвращается через Resource с ключем data
    }

    // __ Получаем с API список заказов ПС (расход ПС)
    const getFabricsOrders = async () => {
        const result = await jwtGet(URL_FABRICS_ORDERS)
        console.log('store: fabric-orders: ', result)
        return result.data
    }

    // __ Получаем с API список заказов ПС (расход ПС)
    const saveFabricsOrdersOrder = async (ordersOrder) => {
        const result = await jwtPost(URL_FABRICS_ORDERS_ORDER, { order: ordersOrder })
        console.log('store: saveFabricsOrdersOrder: ', result)
        return result.data
    }


    // Attract: Меняем статус заказа с расходом ПС для отображения в расчетах
    const setFabricOrderActive = async (id = 0, active = true) => {
        const result = await jwtPatch(URL_FABRICS_ORDERS_SET_ACTIVE, { id, active })
        console.log('store: toggle-active-fabric-order: ', result)
        return result.data
    }

    // Attract: Закрываем заказ с расходом ПС
    const closeFabricOrder = async (id = 0) => {
        const result = await jwtPatch(URL_FABRICS_ORDERS_CLOSE, { id })
        console.log('store: close-fabric-order: ', result)
        return result.data
    }

    // Attract: Получаем с API список всех выполненных рулонов
    const getNotAcceptedToCutRolls = async () => {
        const result = await jwtGet(URL_FABRIC_TASKS_ROLLS_GET_DONE)
        console.log('store: getDoneRolls: ', result)
        return result.data
    }


    // Attract: Изменить статус регистрации рулона в 1С
    const setRollRegisteredStatus = async (id = 0, status = 0) => {
        const result = await jwtPatch(URL_FABRIC_TASKS_EXECUTE_ROLL_SET_REGISTERED, { id, status })
        console.log('store: set-roll-registered-status: ', result)
        return result.data
    }


    // __ Обновить комментарий к рулону
    const updateRollComment = async (id = 0, comment = '') => {
        const result = await jwtPatch(URL_FABRIC_TASKS_ROLL_UPDATE_COMMENT, { id, comment })
        console.log('store: updateRollComment: ', result)
        return result.data
    }


    // Attract: Изменить статус перемещения рулона на закрой
    const setRollMovedStatus = async (id = 0, status = 0) => {
        const result = await jwtPatch(URL_FABRIC_TASKS_EXECUTE_ROLL_SET_MOVED, { id, status })
        console.log('store: set-roll-moved-status: ', result)
        return result.data
    }


    // Attract: Обновляем буфер ПС
    const updateFabricsBuffer = async () => {
        const result = await jwtGet(URL_FABRIC_BUFFER_UPDATE)
        console.log('store: updateFabricsBuffer: ', result)
        return result.data
    }

    // __ Получаем среднюю длину рулона по ПС
    const getFabricsAverageLength = async (id, periodLength = 1 /*in months*/) => {
        const result = await jwtGet(URL_FABRIC_AVERAGE_LENGTH_GET, { id, period: periodLength })
        console.log('store: getFabricsAverageLength: ', result)
        return result.data
    }

    // __ Получаем время переналадки рисунков
    const getFabricsPicturesTuningTime = async () => {
        const result = await jwtGet(URL_FABRIC_PICTURES_TUNING_TIME)
        console.log('store: getFabricsPicturesTuningTime: ', result)
        return result.data
    }

    // __ Сохраняем время переналадки рисунков
    const setFabricsPicturesTuningTime = async (from, to, time) => {
        const result = await jwtPost(URL_FABRIC_PICTURES_TUNING_TIME, { from, to, time })
        console.log('store: setFabricsPicturesTuningTime: ', result)
        return result.data
    }

    // __ Удаляем время переналадки рисунков
    const deleteFabricsPicturesTuningTime = async (from, to) => {
        const result = await jwtDelete(URL_FABRIC_PICTURES_TUNING_TIME, { from, to })
        console.log('store: deleteFabricsPicturesTuningTime: ', result)
        return result.data
    }

    // __ Получаем время переналадки рисунков между двумя рисунками
    const getFabricsPicturesBetweenTuningTime = async (from, to) => {
        const result = await jwtGet(`${URL_FABRIC_PICTURE_TUNING_TIME}/${from}/${to}`)
        console.log('store: getFabricsPicturesBetweenTuningTime: ', result)
        return result.data
    }


    // __ Получаем время переналадки рисунков между двумя ПС
    const getFabricsBetweenTuningTime = async (from, to) => {
        const result = await jwtGet(`${URL_FABRICS_BETWEEN_TUNING_TIME}/${from}/${to}`)
        console.log('store: getFabricsBetweenTuningTime: ', result)
        return result.data
    }

    // __ Получаем последний рисунок с предыдущего СЗ
    const getLastRoll = async (taskDate, machineID) => {
        const result = await jwtGet(`${URL_FABRIC_TASKS_EXECUTE_ROLL_LAST}/${taskDate}/${machineID}`)
        console.log('store: getLastRoll: ', result)
        return result.data
    }


    // __ Меняем комментарий к СЗ на данной СМ
    const updateTaskComment = async (taskId, machineId, description = '') => {
        const result = await jwtPatch(URL_FABRIC_TASK_COMMENT_UPDATE, {
            task   : taskId,
            machine: machineId,
            description
        })
        if (DEBUG) console.log('OrdersStore: updateTaskComment: ', result)
        return result.data
    }


    return {
        fabricsCashe,
        fabricsMemory,
        fabricsCasheIsChanged,
        globalEditMode,
        globalFabricsMode,
        globalTaskProductivity,
        globalRollsIndexes,
        globalActiveRolls,
        globalExecuteRollsInfo,
        globalExecuteMarkRollRolling,
        globalExecuteMarkRollFalse,
        globalExecuteMarkRollFalseReason,
        globalExecuteMarkRollCancel,
        globalExecuteMarkRollCancelReason,
        globalExecuteRollAdd,
        globalExecuteRollAddReason,
        globalExecuteRollAddData,
        globalExecuteRollChangeTextile,
        globalExecuteRollChangeDescription,
        globalExecuteRollChangeTextileLength,
        globalExecuteRollChangeDescriptionText,
        globalStartExecuteRoll,
        globalPauseExecuteRoll,
        globalResumeExecuteRoll,
        globalFinishExecuteRoll,
        globalSelectWorkers,
        globalSelectWorkerId,
        globalSelectWorkerFlag,
        globalCalendarChangeFlag,
        globalOrderManageChangeFlag,
        globalOrderExecuteChangeFlag,
        globalOrderExecuteChangeReason,
        globalOrderContextIsLoading,
        tuningTimeCache,
        clearTaskGlobalProductivity,
        getFabrics,
        getFabricById,
        updateFabric,
        createFabric,
        uploadFabrics,
        deleteFabric,
        getFabricPictureSchemas,
        getFabricPictures,
        getFabricPictureById,
        getFabricPictureByName,

        uploadFabricsPictures,
        updateFabricPicture,
        createFabricPicture,

        getFabricsMachines,
        getFabricsMachineById,
        setFabricsMachineStatusById,
        createFabricMachine,
        updateFabricMachine,

        uploadFabricsOrders,
        getTasksByPeriod,
        getLastDoneFabricTask,
        createFabricTask,
        changeFabricTaskStatus,
        changeFabricTaskDateStatus,
        deleteFabricTaskRollById,
        getFabricTeamNumberByDate,
        updateExecuteRoll,
        addExecuteRoll,
        saveExecuteRollsOrder,
        updateRollComment,
        updateFabricTaskWorkers,
        getFabricExecutingTasks,
        getFabricNotDoneTasks,
        closeFabricTasks,
        getFabricsOrders,
        closeFabricOrder,
        setFabricOrderActive,
        saveFabricsOrdersOrder,
        getFabricTaskContextNotDone,
        changeContextOrder,
        getOrderContext,
        addOrderContextRoll,
        optimizeOrderContext,
        createContextExpense,
        getNotAcceptedToCutRolls,
        setRollRegisteredStatus,
        setRollMovedStatus,
        updateFabricsBuffer,
        getFabricsAverageLength,
        getFabricsPicturesTuningTime,
        setFabricsPicturesTuningTime,
        deleteFabricsPicturesTuningTime,
        getFabricsPicturesBetweenTuningTime,
        getFabricsBetweenTuningTime,
        getLastRoll,
        updateTaskComment,
    }

})

