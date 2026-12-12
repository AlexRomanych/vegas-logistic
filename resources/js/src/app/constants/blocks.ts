// Info Константы для работы с Блоками (Blocks)

import type {
    IBlockCollection,
    IBlock,
    IBlockTask,
    IBlockManufLine,
    IBlockTaskStatusKeys,
    IBlockTaskStatusItem,
    IBlockTaskChange, IBlockCollectionTime, IBlockTaskLinesSubgroup, IBlockDay,
} from '@/types'

// __ Максимальное количество Оптимизируемых Коллекций Блоков
export const MAX_BLOCK_COLLECTIONS_OPTIMIZED = 10

// __ Название вкладки с общим СЗ
export const BLOCK_UNION_TASK_NAME = 'Объединение СЗ'

// __ Продолжительность смены в часах
export const TOTAL_SHIFT_DURATION = 12

// __ Время начала смены
export const START_SHIFT_TIME = '07:30'


export const LINE_0      = '0'
export const LINE_0_NUM  = 0
export const LINE_0_NAME = 'Н/Д'
export const LINE_0_TYPE = 'danger'

export const LINE_1      = '1'
export const LINE_1_NUM  = 1
export const LINE_1_NAME = 'Линия 1'
export const LINE_1_TYPE = 'indigo'

export const LINE_2      = '2'
export const LINE_2_NUM  = 2
export const LINE_2_NAME = 'Линия 2'
export const LINE_2_TYPE = 'orange'

export const LINE_3      = '3'
export const LINE_3_NUM  = 3
export const LINE_3_NAME = 'Линия 3'
export const LINE_3_TYPE = 'success'

export const UNIT        = ''
export const UNIT_PICS   = 'шт.'
export const UNIT_METERS = 'м.п.'

export const CHANGE_1 = '1'
export const CHANGE_2 = '2'


export const OPTIMIZE_BY_TUNING_TIME = 'tuning_time'
export const OPTIMIZE_BY_PRIORITY    = 'priority'

// __ Оптимизация по переходящим рулонам
// __ Не выполненные переходящие рулоны всегда сверху
// __ К ним подтягиваются все остальные
export const OPTIMIZE_BY_ROLLING = 'rolling'

// __ Объект Коллекции блоков
export const BLOCK_COLLECTION_DRAFT: IBlockCollection = {
    id          : 0,
    code_1c     : '',
    name        : '',
    unit        : null,
    kdb         : null,
    kdb_id      : null,
    line        : LINE_1,
    line_alt    : LINE_0,
    line_alt_2  : LINE_0,
    priority    : 0,
    priority_2  : 0,
    priority_3  : 0,
    height      : 0,
    length      : 0,
    productivity: 0,
    active      : true,
    own         : true,
    description : null,
    blocks      : [],
    shown       : true,
}


// __ Объект Блока
export const BLOCK_DRAFT: IBlock = {
    id          : 0,
    code_1c     : '',
    name        : '',
    unit        : null,
    width       : 0,
    length      : 0,
    active      : true,
    description : null,
    collection  : '000000000', // __ Без коллекции
    shown       : true,
    substitution: null,

}

// __ Болванка СЗ Блоков
export const BLOCK_TASK_DRAFT: IBlockTask = {
    id            : 0,
    id_ref        : 0,
    action_at     : '',
    active        : true,
    change        : CHANGE_1,
    position      : 0,
    comment       : null,
    order         : {
        id             : 0,
        order_no_num   : 0,
        order_no_origin: '0',
        order_no_str   : '0',
        load_at        : null,
        comment_1c     : null,
        client         : {
            id        : 0,
            name      : '',
            add_name  : '',
            short_name: '',
        },
        order_type     : {
            id          : 0,
            display_name: '',
            color       : '',
        }
    },
    block_lines   : [],
    statuses      : [],
    current_status: {
        id   : 0,
        name : '',
        color: '',
        pivot: {
            created_at : null,
            duration   : null,
            finished_at: null,
            set_at     : null,
            started_at : null,
        }

    },

    manual_adding: false,
}


// __ Константы смен
export const CHANGES = {
    CHANGE_1: {
        ID        : 1,
        NAME      : CHANGE_1,
        TITLE     : '1',
        ICON      : '①',
        TITLE_ROME: 'I',
        TYPE      : 'indigo',
    },
    CHANGE_2: {
        ID        : 2,
        NAME      : CHANGE_2,
        TITLE     : '2',
        ICON      : '②',
        TITLE_ROME: 'II',
        TYPE      : 'orange',
    },

} as const satisfies Record<string, IBlockTaskChange>


// __ Константы Производственных Линий Блоков
export const BLOCK_MANUF_LINES: Record<string, IBlockManufLine> = {
    LINE_0,
    LINE_1,
    LINE_2,
    LINE_3,
} as const


export const BLOCK_TASK_STATUS_CREATED = 'CREATED'     // __ Создано
export const BLOCK_TASK_STATUS_ROLLING = 'ROLLING'     // __ Переходящий
export const BLOCK_TASK_STATUS_PENDING = 'PENDING'     // __ Готово к выполнению
export const BLOCK_TASK_STATUS_RUNNING = 'RUNNING'     // __ Выполняется
export const BLOCK_TASK_STATUS_DONE    = 'DONE'        // __ Выполнено


// __ Статусы движения СЗ на Блоках
export const BLOCK_TASK_STATUSES: Record<IBlockTaskStatusKeys, IBlockTaskStatusItem> = {
    CREATED: {
        ID      : 1,
        TITLE   : 'Создано',
        WORD    : 'created',
        TYPE    : 'dark',
        PRIORITY: 1,
    },
    ROLLING: {
        ID      : 2,
        TITLE   : 'Создано при закрытии СЗ',
        WORD    : 'rolling',
        TYPE    : 'orange',
        PRIORITY: 2,
    },
    PENDING: {
        ID      : 3,
        TITLE   : 'Готово к выполнению',
        WORD    : 'pending',
        TYPE    : 'primary',
        PRIORITY: 3,
    },
    RUNNING: {
        ID      : 4,
        TITLE   : 'Выполняется',
        WORD    : 'running',
        TYPE    : 'warning',
        PRIORITY: 4,
    },
    DONE   : {
        ID      : 5,
        TITLE   : 'Создано',
        WORD    : 'created',
        TYPE    : 'success',
        PRIORITY: 5,
    },
} as const

// __ Пустой объект Коллекции Блоков для времени переналадки
export const BLOCK_COLLECTION_TIME_DRAFT: IBlockCollectionTime = {
    code_1c       : '',
    db            : false,
    id            : 0,
    line          : LINE_0,
    line_alt      : LINE_0,
    name          : '',
    priority      : '',
    tuning_time   : 0,
    collections_to: []
} as const satisfies IBlockCollectionTime


// __ Пустой объект Для отображения Группы переналадки
export const TUNING_TIME_LINES_SUBGROUP_DRAFT: IBlockTaskLinesSubgroup = {
    subgroupName      : '',
    subgroupId        : 0,
    subgroupOrderTitle: '',
    collapsed         : true,
    subgroupType      : 'stone',
    hasData           : false,
    lines             : [],
    square            : {
        total     : 0,
        done      : 0,
        incomplete: 0,
    },
    amount            : {
        total     : 0,
        done      : 0,
        incomplete: 0,
    },
    time              : {
        total     : 0,
        done      : 0,
        incomplete: 0,
    },
    priority          : 0,
    isTuning          : true,
    totals            : {
        amount    : { total: 0, done: 0 },
        square    : { total: 0 },
        labor_cost: { total: 0 },
    }
} as const satisfies IBlockTaskLinesSubgroup

// __ Болванка дня производства Блоков
export const BLOCK_DAY_DRAFT: IBlockDay = {
    id           : 0,
    change       : CHANGE_1,
    action_at    : '',
    action_at_str: '',
    description  : null,
    comment      : null,
    start_at     : null,
    paused_at    : null,
    resume_at    : null,
    finish_at    : null,
    duration     : 0,
    block_tasks  : [],
    responsible  : null,
    workers      : [],
    ready        : false,  // __ Готовность к добавлению новых СЗ
    cell_events  : [],
    assembler    : 0,
}
