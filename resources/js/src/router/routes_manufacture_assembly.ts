// Info Участок сборки

import type { IRouteMeta } from '@/types'
import { ROUTER_PAGE_MODE } from '@/app/constants/common.ts'

// Префикс для всех роутов производства
const _MANUFACTURE_PREFIX = '/manufacture'
const _CELL_PREFIX = '/cell'
const _ASSEMBLY_PREFIX = '/assembly'
const _MAIN_PREFIX = _MANUFACTURE_PREFIX + _CELL_PREFIX + _ASSEMBLY_PREFIX + '/'
// const _TASK_PREFIX = '/task'

const assembly = [
    {
        // ___ Основная менюха
        path: _MAIN_PREFIX,
        name: 'manufacture.cell.assembly',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/TheAssemblyMain.vue'),
        meta: {
            title: 'Сборочный цех'
        } as IRouteMeta,
    },

    {
        // ___ Группы модели для сортировки
        path: _MAIN_PREFIX + 'model/manufacture/groups/show',
        name: 'manufacture.cell.assembly.model.manufacture.groups.show',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_models_manufacture_groups/TheAssemblyManufactureGroupsShow.vue'),
        meta: {
            title: 'Группы моделей для сортировки'
        } as IRouteMeta,
    },

    {
        // ___ Создание Группы моделей для сортировки
        path: _MAIN_PREFIX + 'model/manufacture/groups/create',
        name: 'manufacture.cell.assembly.model.manufacture.groups.create',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_models_manufacture_groups/TheAssemblyManufactureGroupEdit.vue'),
        meta: {
            title: 'Создание Группы моделей для сортировки',
            mode : ROUTER_PAGE_MODE.CREATE,
        } as IRouteMeta,
    },

    {
        // ___ Редактирование Группы моделей для сортировки
        path: _MAIN_PREFIX + 'model/manufacture/groups/edit/:id',
        name: 'manufacture.cell.assembly.model.manufacture.groups.edit',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_models_manufacture_groups/TheAssemblyManufactureGroupEdit.vue'),
        meta: {
            title: 'Редактирование Группы моделей для сортировки',
            mode : ROUTER_PAGE_MODE.EDIT,
        } as IRouteMeta,
    },

    {
        // ___ Управление планом Cборочного цеха - Календарь
        path: _MAIN_PREFIX + 'plan/manage',
        name: 'manufacture.cell.assembly.plan.manage',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_manage/TheAssemblyManage.vue'),
        // component: () => import('@/components/dashboard/plans/ThePlanManageAssembly.vue'), // Переносим в планы
        meta: {
            title: 'Управление планом Сборочного цеха - Календарь'
        } as IRouteMeta,
    },

    {
        // ___ Управление планом Cборочного цеха - Список
        path: _MAIN_PREFIX + 'plan/manipulate',
        name: 'manufacture.cell.assembly.plan.manipulate',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_manipulate/TheAssemblyManipulate.vue'),
        meta: {
            title: 'Управление планом Сборочного цеха - Список'
        } as IRouteMeta,
    },

    {
        // ___ Фиксация действий Участков Cборочного цеха - День производства
        path: _MAIN_PREFIX + 'manipulate/day/:date',
        name: 'manufacture.cell.assembly.manipulate.day',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_manipulate_day/TheAssemblyManipulateDay.vue'),
        meta: {
            title: 'Сменные Задания участков Сборки'
        } as IRouteMeta,
    },

    {
        // ___ Справочник Статусов Движения СЗ
        path     : _MAIN_PREFIX + 'task/statuses',
        name     : 'manufacture.cell.assembly.task.statuses',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/statuses/TheAssemblyStatusesShow.vue'),
        meta     : {
            title: 'Статусы движения Сменных заданий Сборки'
        } as IRouteMeta,
    },

    {
        // ___ Печать
        path     : _MAIN_PREFIX + 'task/print',
        name     : 'manufacture.cell.assembly.task.print',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_print/AssemblyTaskPrintForm.vue'),
        meta     : {
            title     : 'Страница печати сменного задания участка Сборки',
            hideNavbar: true,
        } as IRouteMeta,
    },

    {
        // ___ Печать Бортов ППУ
        path     : _MAIN_PREFIX + 'task/print/foam/sides',
        name     : 'manufacture.cell.assembly.task.print.foam.sides',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_print/AssemblyTaskPrintFormFoamSides.vue'),
        meta     : {
            title     : 'Страница печати сменного задания участка Сборки: Резка Бортов ППУ',
            hideNavbar: true,
        } as IRouteMeta,
    },

    {
        // ___ Печать Настилов ППУ
        path     : _MAIN_PREFIX + 'task/print/foam/layers',
        name     : 'manufacture.cell.assembly.task.print.foam.layers',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_print/AssemblyTaskPrintFormFoamLayers.vue'),
        meta     : {
            title     : 'Страница печати сменного задания участка Сборки: Резка Настилов ППУ',
            hideNavbar: true,
        } as IRouteMeta,
    },

    {
        // ___ Печать Тонкого Настила
        path     : _MAIN_PREFIX + 'task/print/thin/layers',
        name     : 'manufacture.cell.assembly.task.print.thin.layers',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_print/AssemblyTaskPrintFormThinLayers.vue'),
        meta     : {
            title     : 'Страница печати сменного задания участка Сборки: Резка Тонкого Настила',
            hideNavbar: true,
        } as IRouteMeta,
    },

    {
        // ___ Печать Ламит + Столы
        path     : _MAIN_PREFIX + 'task/print/assembly/lines',
        name     : 'manufacture.cell.assembly.task.print.assembly.lines',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/assembly_print/AssemblyTaskPrintFormAssemblyLines.vue'),
        meta     : {
            title     : 'Страница печати сменного задания участка Сборки: Линии Сборки',
            hideNavbar: true,
        } as IRouteMeta,
    },


    {
        // ___ Тест
        path     : _MAIN_PREFIX + 'test',
        name     : 'manufacture.cell.assembly.test',
        component: () => import('@/components/dashboard/manufacture/cells/assembly/Test.vue'),
        meta     : {
            title: 'Тестовая страница',
        } as IRouteMeta,
    },


]

export default assembly



