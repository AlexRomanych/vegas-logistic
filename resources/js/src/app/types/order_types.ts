// ___ Тут все тиы для Заказов

import type { IColorTypes } from '@/app/constants/colorsClasses.ts'
import { ACCESSORIES_TYPE, MATTRESSES_TYPE } from '@/app/constants/orders.ts'
import type { ICuttingTableKeys, ICuttingTaskLineDetail } from '@/types/cutting_types.ts'
import type { IBlockManufLine } from '@/types/blocks_types.ts'

// __ Тип изделий
export type IElementTypeUnion = typeof ACCESSORIES_TYPE | typeof MATTRESSES_TYPE


export interface IRenderOrder {
    id: number
    active: boolean
    elements_type_ref: string       // __ Типы элементов референсный (матрасы или чехлы или что-то ещё)
    elements_type: string           // __ Типы элементов (матрасы + чехлы)
    elements_type_render: string    // __ Типы элементов (матрасы + чехлы) на русском
    client: IRenderOrderClient
    client_name_1c: string
    order_no_str: string
    no_1c: string
    code_1c: string
    order_type: IRenderOrderType
    amounts: IRenderOrderAmounts

    status: number

    comment_1c: string
    description?: string

    // __ КС
    manager_start: string | null
    manager_end: string | null

    // __ КБ
    design_end: string | null
    design_start: string | null
    manager_load_date: string | null        // __ Дата загрузки в КБ менеджером из 1С

    unload_at: string | null
    load_at: string | null
    created_at: string | null

    order_period: string
    responsible: string | null

    is_forecast: boolean                    // __ Прогнозный заказ или нет
    shown: boolean                          // __ Показывать или нет в плане
    stat_include: boolean                   // __ Включать в статистику или нет

    lines: IRenderOrderLine[]

    collapsed?: boolean

    has_tasks: {
        cutting_task: boolean,
        sewing_task: boolean,
        assembly_task: boolean,
        block_task: boolean,
        expense_exists: boolean,
    }

    tasks: {
        sewing_tasks: IRenderTask[],
        cutting_tasks: IRenderTask[],
    }
}


export interface IRenderOrderCuttingTask {
    id: number
    lines: IRenderOrderLine[]
    order_no_origin: string | null
    collapsed: boolean
}

export interface IRenderOrderAssemblyTask {
    id: number
    lines: IRenderOrderLine[]
    order_no_origin: string | null
    collapsed: boolean
}

export interface IRenderOrderClient {
    id: number
    short_name: string
}

export interface IRenderOrderType {
    color: string
    display_name: string
}

export interface IRenderOrderAmounts {
    averages: number
    children: number
    covers: number
    formats: number
    mattresses: number
    totals: number
    unknowns: number
    up_covers: number
}

export interface IRenderOrderLine {
    size: string
    textile: string
    amount: number
    composition: string
    describe_1: string
    describe_2: string
    describe_3: string
    id: number
    model: IRenderOrderLineModel
    materials?: IRenderOrderLineMaterial[]
    specification?: IRenderOrderLineSpecification
    specification_add?: IRenderOrderLineSpecification
    cutting_lines?: IRenderOrderLineCuttingLine[]
    assembly_lines?: IRenderOrderLineAssemblyLine[]
    block_lines?: IRenderOrderLineBlockLine[]
    collapsed_materials?: boolean
    collapsed_cutting_details?: boolean
    collapsed_assembly_sectors?: boolean
    collapsed_blocks?: boolean

    spec_name: string | null
    spec_name_add: string | null
}


export interface IRenderOrderLineCuttingLine {
    id: number
    amount: number
    table: ICuttingTableKeys
    fabric_construct: string[]
    cut_length: number
    cut_width: number
    angle?: string
    is_panel: boolean
    is_side: boolean
    time: number
    detail: ICuttingTaskLineDetail
    expense: number
    cut: string | null
    finished_at: string | null
    false_at: string | null
}


export interface IRenderOrderLineAssemblyLine {
    amount: number
    false_at: string | null
    finished_at: string | null
    id: number
    sectors: IRenderOrderLineAssemblyLineSector[]
    time: number
    description: string|null
}

export interface IRenderOrderLineAssemblyLineSector {
    id: number
    sector: string
    detail_width: number
    detail_length: number
    detail_height: number
    material_code_1c: string
    material_name: string
    expense: number
    rest: number
    total: number
    expense_per_pic: number
    rest_per_pic: number
    total_per_pic: number
    amount: number
    count: number
    time: number
    false_at: string | null
    finished_at: string | null
    false_reason: string|null
    description: string|null
    position: number
}


export interface IRenderOrderLineBlockLine {
    block_code_1c: string
    block_name: string
    amount: number
    manuf_line: IBlockManufLine
}


export interface IRenderOrderLineModel {
    base_composition: string
    code_1c: string
    is_auto: boolean
    is_solid: boolean
    is_solid_hard: boolean
    is_solid_light: boolean
    is_undefined: boolean
    is_universal: boolean
    kant: string | null
    model_type: string
    name_report: string
    tkch: string | null
    lamit: boolean | null
}

export interface IRenderOrderLineMaterial {
    pivot_id: number
    active: boolean
    code_1c: string
    name: string
    expense_per_pic: number
    rest_per_pic: number
    unit: string
}

export interface IRenderOrderLineSpecification {
    code_1c: string
    name: string
}

export interface IRenderTask {
    task_id: number
    action_at: string
    line_ids: number[]
    status: IRenderTaskStatus

}

export interface IRenderTaskStatus {
    status_id: number
    display_name: string
    set_at: string | null
}

// ___ Проверенная Заявка, которая вернулась с сервера
export interface IValidatedOrder {
    client_id: number
    client_full_name: string
    client_add_name: string
    client_code: string
    order_code: string
    order_no: string
    order_no_1c: string
    manuf_at_1c: string
    load_at: string
    load_at_1c: string
    unload_at: string
    kb_start: string
    kb_end: string
    mg_start: string
    mg_end: string
    responsible: string
    comment: string
    base: string
    service: string

    collapsed?: boolean
    elements_type?: string
    renderType?: IColorTypes,

    validate: IValidatedOrderValidator

    items: IValidatedOrderItem[]
}

export interface IValidatedOrderItem {
    n: string
    c: string
    s: string
    t: string
    a: number
    d: string
    d1: string
    d2: string
    d3: string

    validate: IValidatedOrderValidator
}

export interface IValidatedOrderValidator {
    check: string
    advice: string
    action: string
    mem_action?: string
}


// ___ Типы Заявок
export interface IOrderType {
    id: number
    type_index: string
    name: string
    display_name: string
    active: boolean
    color: string
    comment: string | null
    description: string
}
