const menuData = () => {

    return [
        {
            group: {name: 'Производство', shown: true, isActive: true, icon: 'HomeModernIcon'},
            items:
                [
                    {name: 'План', path: 'plans', shown: true, isActive: true,},
                    {name: 'Группы ПЯ', path: 'manufacture.cells.groups', shown: true, isActive: true,},
                    {name: 'Производственные ячейки (ПЯ)', path: 'manufacture.cells', shown: true, isActive: true,},
                    {name: 'Стежка', path: 'manufacture.cell.fabrics', shown: true, isActive: true,},
                    {name: 'Раскрой', path: 'manufacture.cell.cutting', shown: true, isActive: true,},
                    {name: 'Пошив', path: 'manufacture.cell.sewing', shown: true, isActive: true,},
                    {name: 'Сборка', path: 'manufacture.cell.assembly', shown: true, isActive: true,},
                    {name: 'Блоки', path: 'manufacture.cell.blocks', shown: true, isActive: true,},
                    {name: 'Бизнес-процессы', path: 'business.processes', shown: true, isActive: true,},

                    // {name: 'Сменные задания', path: 'manufacture.cells.tasks', shown: true, isActive: true,},
                    // {name: 'План производства по ПЯ', path: 'plan', shown: true, isActive: true,},
                    // {name: 'Планирование производства', path: '', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: 'Заявки', shown: true, isActive: true, icon: 'ShoppingCartIcon'},
            items:
                [
                    {name: 'Заявки за период', path: 'orders', shown: true, isActive: true,},
                    {name: 'Загрузить с диска', path: 'orders.upload', shown: true, isActive: true,},
                    {name: 'Типы заявок', path: 'orders.types', shown: true, isActive: true,},
                    {name: 'Новая заявка', path: 'orders.average.add', shown: true, isActive: true,}, // __ Добавить прогнозную Заявку
                    {name: 'Загрузить из 1C', path: 'plan', shown: false, isActive: false,},
                ]
        },
        {
            group: {name: 'Модели', shown: true, isActive: true, icon: 'PuzzlePieceIcon'},
            items:
                [
                    {name: 'Справочник моделей', path: 'models', shown: true, isActive: true,},
                    {name: 'Справочник материалов', path: 'materials', shown: true, isActive: true,},
                    {name: 'Справочник процедур расчета', path: 'procedures', shown: true, isActive: true,},
                    {name: 'Справочник спецификаций', path: 'constructs', shown: true, isActive: true,},
                    {name: 'Обновление справочников', path: 'models.references.update', shown: true, isActive: true,},
                    {name: 'Добавление нестандартных (тендерных) спецификаций', path: 'constructs.add', shown: true, isActive: true,},
                    // {name: 'Обновление списка моделей', path: 'models.upload', shown: true, isActive: true,},
                    // {name: 'Обновление списка материалов', path: 'materials.upload', shown: true, isActive: true,},
                    // {name: 'Обновление списка процедур расчета', path: 'procedures.upload', shown: true, isActive: true,},
                    // {name: 'Обновление спецификаций', path: 'constructs.upload', shown: true, isActive: true,},
                    // {name: 'Загрузка из базы', path: 'models.load', shown: false, isActive: false,},
                ]
        },
        {
            group: {name: 'Клиенты', shown: true, isActive: true, icon: 'UserGroupIcon'},
            items:
                [
                    {name: 'Список клиентов', path: 'clients', shown: true, isActive: true,},
                    {name: 'Загрузка из базы', path: 'clients.load', shown: true, isActive: false,},
                    {name: 'Новый клиент', path: 'clients.create', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: 'Персонал', shown: true, isActive: true, icon: 'UserPlusIcon'},
            items:
                [
                    {name: 'Список сотрудников', path: 'workers', shown: true, isActive: true,},
                    {name: 'Добавить сотрудника', path: 'worker.create', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: 'Справочники', shown: true, isActive: true, icon: 'BookOpenIcon'},
            items:
                [
                    {name: 'Группы ПЯ', path: 'manufacture.cells.groups', shown: true, isActive: true,},
                    {name: 'Производственные ячейки (ПЯ)', path: 'manufacture.cells', shown: true, isActive: true,},
                    {name: 'Список клиентов', path: 'clients', shown: true, isActive: true,},
                    {name: 'Причины изменения статуса', path: 'reasons', shown: true, isActive: true,},
                    {name: 'Типы заявок', path: 'orders.types', shown: true, isActive: true,},

                    {name: 'Справочник моделей', path: 'models', shown: true, isActive: true,},
                    {name: 'Справочник материалов', path: 'materials', shown: true, isActive: true,},
                    {name: 'Справочник процедур расчета', path: 'procedures', shown: true, isActive: true,},
                    {name: 'Справочник спецификаций', path: 'constructs', shown: true, isActive: true,},
                    {name: 'Справочник Пружинных блоков', path: 'manufacture.cell.blocks.collections.show', shown: true, isActive: true},

                    {name: 'Справочник ПС', path: 'manufacture.cell.fabrics.show', shown: true, isActive: true},
                    {name: 'Справочник Стегальных машин', path: 'manufacture.cell.fabrics.machines', shown: true, isActive: true},
                    {name: 'Справочник рисунков ПС', path: 'manufacture.cell.fabric.pictures.show', shown: true, isActive: true},

                    {name: 'Список сотрудников', path: 'workers', shown: true, isActive: true,},

                    {name: 'Конструкторская документация Чехлов (КДЧ)', path: 'manufacture.textile.design.show', shown: true, isActive: true},
                    {name: 'Конструкторская документация Блоков (КДБ)', path: 'manufacture.blocks.design.show', shown: true, isActive: true},
                    {name: 'Группы моделей для сортировки', path: 'manufacture.cell.assembly.model.manufacture.groups.show', shown: true, isActive: true},
                ]
        },
        {
            group: {name: 'Инструменты', shown: true, isActive: true, icon: 'WrenchScrewdriverIcon'},
            items:
                [
                    {name: 'Резка ППУ(A)', path: '', shown: true, isActive: false,},
                    {name: 'Резка ППУ', path: '', shown: true, isActive: false,},
                ]
        },
        {
            group: {name: 'Склад', shown: true, isActive: false, icon: 'BuildingStorefrontIcon'},
            items:
                [
                    {name: 'План отгрузок', path: 'plan', shown: true, isActive: true,},
                    {name: 'Динамика загрузки склада', path: 'plan', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: 'Отчеты', shown: true, isActive: false, icon: 'ClipboardDocumentIcon'},
            items:
                [
                    {name: 'Report_1', path: 'plan', shown: true, isActive: true,},
                    {name: 'Report_2', path: 'plan', shown: true, isActive: true,},
                    {name: 'Report_3', path: 'plan', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: 'Пользователи', shown: true, isActive: false, icon: 'UsersIcon'},
            items:
                [
                    {name: 'User_1', path: 'plan', shown: true, isActive: true,},
                    {name: 'User_2', path: 'plan', shown: true, isActive: true,},
                    {name: 'User_3', path: 'plan', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: 'Настройки', shown: true, isActive: true, icon: 'Cog8ToothIcon'},
            items:
                [
                    {name: 'События системы', path: 'app.events.logs', shown: true, isActive: true,},
                    // {name: 'Setting_2', path: 'plan', shown: true, isActive: true,},
                    // {name: 'Setting_3', path: 'plan', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: 'Tutorials', shown: false, isActive: false, icon: 'BookOpenIcon'},
            items:
                [
                    {name: 'Tutorial 1', path: 'plan', shown: true, isActive: true,},
                    {name: 'Tutorial 2', path: 'plan', shown: true, isActive: true,},
                    {name: 'Tutorial 3', path: 'plan', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: '1234567890', shown: false, isActive: false, icon: 'BookOpenIcon'},
            items:
                [
                    {name: 'Tutorial 1', path: 'plan', shown: true, isActive: true,},
                    {name: 'Tutorial 2', path: 'plan', shown: true, isActive: true,},
                    {name: 'Tutorial 3', path: 'plan', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: 'UI', shown: false, isActive: false, icon: 'BookOpenIcon'},
            items:
                [
                    {name: 'User Interface', path: 'ui.show', shown: true, isActive: true,},
                    {name: 'Test', path: 'test.show', shown: true, isActive: true,},
                ]
        },
        {
            group: {name: 'Templatest', shown: false, isActive: true, icon: 'BookOpenIcon'},
            items:
                [
                    {name: 'Drag and Drop', path: 'templatest.dragndrop', shown: true, isActive: true,},
                    {name: 'Test', path: 'test.show', shown: true, isActive: true,},
                ]
        }


    ]
}

// Добавляем id к группам и подменю
// Делаем защиту: если path='' то isActive = false
const menu = menuData().map((item, index) => {
    const {group, items} = item
    group.id             = ++index
    const newItems       = items.map((item, index) => {
        item.isActive = item.path !== ''
        return {...item, 'id': ++index}
    })

    return {group, items: newItems}
})

export default menu
