<?php

namespace App\Services\Manufacture;


use App\Classes\AssemblySize;
use App\Models\Manufacture\Cells\Assembly\AssemblyTask;
use App\Models\Manufacture\Cells\Assembly\AssemblyTaskLine;
use App\Models\Manufacture\Cells\Assembly\AssemblyTaskLineSector;
use App\Models\Manufacture\Cells\Assembly\AssemblyTaskStatus;
use App\Models\Materials\Material;
use App\Models\Models\Model;
use App\Models\Order\Order;
use App\Models\Order\OrderLine;
use App\Services\BusinessProcessesService;
use App\Services\ModelsService;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Throwable;

//use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Collection;

use function PHPUnit\Framework\isNull;

final class AssemblyService
{

    /**
     *  ___ Создать СЗ для Сборки из основного Заказа
     * @param int $orderId             __ ID основного Заказа
     * @param string|null $plannedDate __ Дата планируемого выполнения СЗ - должна быть либо дата, либо смещение, приоритет - дата
     * @return AssemblyTask|null
     * @noinspection DuplicatedCode
     * @throws Throwable
     */
    public static function createAssemblyTaskFromOrderId(
        int $orderId,
        string|null $plannedDate = null,
    ): ?AssemblyTask {
        try {
            // __ Проверяем на существование заказа
            $order = Order::query()->with(['lines', 'lines.model', 'client'])->find($orderId);
            if (!$order) {
                return null;
            }

            // __ Получаем плановую дату
            if (!(is_null($plannedDate) || $plannedDate === '')) {
                $plannedDate = normalizeToCarbon($plannedDate);
            } else {
                // __ Получаем смещение в днях для Пошива
                $offset      = BusinessProcessesService::getDateOffsetForOrderMovingProcessByNodeIdAndClientId(ASSEMBLY_NODE_ID, $order->client->id);
                $plannedDate = normalizeToCarbon($order->load_at)->addDays($offset);
            }

            $createdTask = null;
            DB::transaction(function () use ($order, $plannedDate, &$createdTask) {
                // __ Создаем СЗ
                $createdTask = AssemblyTask::query()->create([
                    'action_at' => $plannedDate,
                    'order_id'  => $order->id,
                    'position'  => self::getAssemblyTaskLastPositionInDay($plannedDate) + 1, // __ Получаем позицию для нового СЗ
                ]);

                if (!$createdTask) {
                    throw new Exception('Failed to create AssemblyTask');
                }

                $summarySectorsExpense = [];
                foreach (AssemblyTask::ASSEMBLY_TASK_SECTORS as $sector) {
                    $summarySectorsExpense[$sector] = self::getSectorExpense($order->id, $sector);
                }


                // __ Создаем контент (строки) СЗ
                $position = 1;
                foreach ($order->lines as $line) {
                    // __ Если это расчетная модель (AVERAGE), то ставим позицию 0
                    // if ($order->lines->count() === 1 && ModelsService::isElementAverage($line->model_code_1c)) {
                    //     $position = 0;
                    // }

                    // __ Сам контент (строки) СЗ
                    /** @var AssemblyTaskLine $createdTaskLine */
                    $createdTaskLine = AssemblyTaskLine::query()->create([
                        'assembly_task_id' => $createdTask->id,
                        'order_line_id'    => $line->id,
                        'amount'           => $line->amount,
                        'position'         => $position++,
                        'time'             => 0,
                        'assembly_line'    => $line->model->lamit === true ? Model::ASSEMBLY_LINE_LAMIT : Model::ASSEMBLY_LINE_TABLE,
                        //'assembly_line'    => isNull($line->model->lamit) ?? $line->model->lamit === true ? Model::ASSEMBLY_LINE_LAMIT : Model::ASSEMBLY_LINE_TABLE,

                        // __ Задаем подмену свойств
                        'phantom'          => null,
                        'phantom_json'     => null,

                    ]);

                    // __ Контекст в разрезе производственного участка
                    foreach (AssemblyTask::ASSEMBLY_TASK_SECTORS as $sector) {
                        $sectorExpense = $summarySectorsExpense[$sector][$line->id] ?? null;

                        if (!isset($sectorExpense)) {
                            continue;
                        }

                        foreach ($sectorExpense as $expense) {
                            // __ Получаем размер детальки
                            $assemblySize = new AssemblySize($sector, $expense->outputs, $expense->scopes, $line->width, $line->length, $line->height);

                            //$a = 0;

                            $details = $assemblySize->getDetails();
                            foreach ($details as $detail) {
                                $a = 0;


                                /** @var AssemblyTaskLineSector $createdTaskLineSector */
                                $createdTaskLineSector = AssemblyTaskLineSector::query()->create([

                                    // __ Связи
                                    'assembly_task_line_id' => $createdTaskLine->id,
                                    'order_line_id'         => $line->id,

                                    // __ Количество
                                    'amount'                => $line->amount * $detail['amount'],
                                    'count'                 => $detail['amount'],   // __ Количество на единицу
                                    //'count'                 => $assemblySize->getAmount(),

                                    // __ Параметры
                                    'width'                 => $line->width,
                                    'length'                => $line->length,
                                    'height'                => $line->height,

                                    // __ Размеры детальки
                                    'detail_width'          => $detail['width'],
                                    'detail_length'         => $detail['length'],
                                    'detail_height'         => $detail['height'],
                                    //'detail_width'          => $assemblySize->getWidth(),
                                    //'detail_length'         => $assemblySize->getLength(),
                                    //'detail_height'         => $assemblySize->getHeight(),

                                    // __ Тип детальки (бок, торец или настил)
                                    'detail_type'           => $detail['type'] ?? null,

                                    // __ Материал
                                    'material_code_1c'      => $expense->material_code_1c,
                                    'material_name'         => $expense->material_name_expense,

                                    // __ Расход
                                    'expense'               => (float)$expense->expense,
                                    'rest'                  => (float)$expense->rest,
                                    'total'                 => (float)$expense->expense + (float)$expense->rest,

                                    'expense_per_pic' => (float)$expense->expense_per_pic,
                                    'rest_per_pic'    => (float)$expense->rest_per_pic,
                                    'total_per_pic'   => (float)$expense->expense_per_pic + (float)$expense->rest_per_pic,

                                    // __ Трудозатраты
                                    'time'            => 0,

                                    // __ Участок
                                    'sector'          => $sector,

                                    // __ Задаем подмену свойств
                                    'phantom'         => null,
                                    'phantom_json'    => null,

                                    //'position'              => 0,
                                ]);
                            }
                        }
                    }
                }

                // __ Создаем запись в Статусе: Создано
                $createdTask->statuses()->attach([
                    AssemblyTaskStatus::ASSEMBLY_STATUS_CREATED_ID => [
                        'set_at'     => now(),
                        'created_by' => auth()->id(),
                    ]
                ]);
            });

            return $createdTask;
        } catch (Exception|Throwable $e) {
            throw ($e);
        }
    }


    /**
     *   ___ Распределяем СЗ по Частям СЗ
     *   ___ Сюда приходим тогда, когда есть прогнозное СЗ, а поверх него загружаем Заявку
     * @param int $orderId
     * @return bool
     * @throws Throwable
     */
    public static function distributeAssemblyTaskFromOrderId(int $orderId): bool
    {
        // !!! Костыль !!! Доработать процедуру распределения
        self::createAssemblyTaskFromOrderId($orderId);
        return true;
    }


    /**
     * ___ Получаем позицию последнего СЗ в дне
     * @param string|Carbon|null $date Дата нужного дня
     * @return int
     */
    public static function getAssemblyTaskLastPositionInDay(string|Carbon $date = null): int
    {
        if (is_null($date) || $date === '') {
            return 0;
        }

        $date = normalizeToCarbon($date);

        return AssemblyTask::query()
            ->whereDate('action_at', $date)
            ->count();
        // return SewingTask::query()->whereDate('action_at', $date)->max('position');
    }


    // ___ Получаем список кодов из 1с для нужнуго участка производства (ППУ, Латекс, Тонкий настил, ...)
    public static function getSectorCodes1c(string $sector): array
    {
        $codes = match ($sector) {
            AssemblyTask::ASSEMBLY_TASK_SECTOR_LATEX      => ['000000011'],
            AssemblyTask::ASSEMBLY_TASK_SECTOR_COCONUT    => ['000000003'],
            AssemblyTask::ASSEMBLY_TASK_SECTOR_LAYER      => ['000000447'],
            AssemblyTask::ASSEMBLY_TASK_SECTOR_FOAM_SIDE,
            AssemblyTask::ASSEMBLY_TASK_SECTOR_FOAM_LAYER => ['000000021', '000001933'], // __ ППУ + AirFoam
            default                                       => [''],
        };

        $groups = Material::query()
            ->assembly($codes)
            ->get();

        $codes = [];
        foreach ($groups as $group) {
            foreach ($group->categories as $category) {
                foreach ($category->materials as $material) {
                    $codes[] = $material->code_1c;
                }
            }
        }

        return $codes;
    }


    /**
     * ___ Получаем расход по строкам контекста Заявки (OrderLines)
     * @param int $orderId
     * @param string $sector
     * @return array
     */
    public static function getSectorExpense(int $orderId, string $sector): array
    {
        // __ Получаем коды материалов, которые нужно дернуть
        $codes = self::getSectorCodes1c($sector);

        // Проверяем, относится ли сектор к особым случаям ('side' или 'layer')
        $isSide          = ($sector === AssemblyTask::ASSEMBLY_TASK_SECTOR_FOAM_SIDE);
        $isLayer         = ($sector === AssemblyTask::ASSEMBLY_TASK_SECTOR_FOAM_LAYER);
        $isSpecialSector = $isSide || $isLayer;

        // __ Получаем Расход
        /** @noinspection PhpUnnecessaryLocalVariableInspection */
        $groupedPivotRecordsExpense = DB::table('order_line_material_pivot as pivot')
            ->join('order_lines as lines', 'lines.id', '=', 'pivot.order_line_id')
            ->where('lines.order_id', $orderId)

            // __ Только выбранные материалы
            ->whereIn('pivot.material_code_1c', $codes)

            // __ Условия фильтрации по полю procedure для 'side' и 'layer'
            ->when($isSpecialSector, function ($query) use ($isSide, $isLayer) {
                // __ Поле procedure НЕ должно содержать "шт" (без учета регистра)
                // В PostgreSQL используем ILIKE (или LOWER(pivot.procedure) NOT LIKE '%шт%')
                //$query->where('pivot.procedure', 'NOT ILIKE', '%шт%');
                //$query->whereRaw("LOWER(pivot.procedure) NOT LIKE '%шт%'");

                $query->whereRaw("pivot.procedure !~* ?", ['[Шш][Тт]']);
                //$query->whereRaw("pivot.procedure !~* ?", ['[Шш][Тт]']);

                //$query->where('pivot.procedure', 'NOT LIKE', '%шт%')
                //    ->where('pivot.procedure', 'NOT LIKE', '%Шт%')
                //    ->where('pivot.procedure', 'NOT LIKE', '%ШТ%');

                // __ Если sector == 'side' -> должно быть слово "борт"
                if ($isSide) {
                    //$query->where('pivot.procedure', 'ILIKE', '%борт%');
                    $query->whereRaw("pivot.procedure ~* ?", ['[Бб][Оо][Рр][Тт]']);
                    //$query->whereRaw("LOWER(pivot.procedure) LIKE '%борт%'");

                    //$query->whereRaw("pivot.procedure ~* ?", ['[Бб][Оо][Рр][Тт]']);

                    //$query->where(function ($q) {
                    //    $q->where('pivot.procedure', 'LIKE', '%борт%')
                    //        ->orWhere('pivot.procedure', 'LIKE', '%Борт%')
                    //        ->orWhere('pivot.procedure', 'LIKE', '%БОРТ%');
                    //});
                }

                // __ Если sector == 'layer' -> должно быть слово "наст"
                if ($isLayer) {
                    //$query->whereRaw("pivot.procedure ~* ?", ['[Нн][Аа][Сс][Тт]']);
                    $query->whereRaw("pivot.procedure ~* ?", ['[Нн][Аа][Сс][Тт]']);
                    //$query->whereRaw("LOWER(pivot.procedure) LIKE '%наст%'");
                    //$query->whereRaw('LOWER(pivot.procedure) LIKE ?', ['%наст%']);
                    //$query->where('pivot.procedure', '~*', 'наст');
                    //$query->where('pivot.procedure', 'LIKE', '%Наст%');

                    //$query->where(function ($q) {
                    //    $q->where('pivot.procedure', 'LIKE', '%наст%')
                    //        ->orWhere('pivot.procedure', 'LIKE', '%Наст%')
                    //        ->orWhere('pivot.procedure', 'LIKE', '%НАСТ%');
                    //});
                }
            })

            // __ Перечисляем только те поля, которые нам реально нужны:
            ->select([
                'pivot.order_line_id', // ⚠️ КРИТИЧЕСКИ ВАЖНО для последующего groupBy!
                'pivot.material_code_1c',
                'pivot.material_name_expense',
                'pivot.detail',
                'pivot.position',
                'pivot.expense',
                'pivot.rest',
                'pivot.expense_per_pic',
                'pivot.rest_per_pic',
                'pivot.outputs',
                'pivot.scopes',
            ])
            ->orderBy('pivot.position', 'asc')
            ->get()
            ->groupBy('order_line_id')
            ->toArray();


        return $groupedPivotRecordsExpense;
    }

    /**
     * ___ Фильтруем по Чехлу
     * @param Collection $data
     * @return Collection
     */
    public static function filterCovers(Collection $data): Collection
    {
        // __ Фильтруем вложенную коллекцию lines для каждой задачи
        return $data->transform(function ($task) {
            // __ Оставляем только те строки, модель не Чехол
            $filteredLines = $task->lines->filter(function ($line) {
                return ModelsService::isElementBase($line->orderLine->model);
            });

            // __ Перезаписываем загруженную связь lines отфильтрованной коллекцией (без сброса индексации ключей)
            $task->setRelation('lines', $filteredLines->values());

            return $task;
        });
    }


    /**
     * ___ Массовое обновление СЗ
     * @param array $rows
     * @return void
     * @throws Throwable
     * @noinspection DuplicatedCode
     */
    public static function bulkUpdateTasks(array $rows): void
    {
        // __ Получаем имя таблицы
        $table = (new AssemblyTask)->getTable();

        // __ 1. Находим только те ID, у которых действительно меняется позиция (чтобы не уводить в минус лишнее)
        $idsForMinus = array_column(array_filter($rows, fn($r) => isset($r['position'])), 'id');

        // __ 2. Находим все ID, которые участвуют в обновлении (хоть позиция, хоть amount)
        $allIds = array_column($rows, 'id');

        DB::transaction(function () use ($table, $rows, $idsForMinus, $allIds) {
            // Warning!!! Не работает. Уводит position в минус.
            // !!! В чем проблема сейчас?
            // !!! Твой «ШАГ 1» уводит записи в минус на текущей дате (action_at). Если на новой дате, куда ты хочешь перенести задачу,
            // !!!уже есть запись с такой же позицией, ты все равно получишь Unique violation.
            // !!! Решение: Полное «обнуление» конфликта
            // !!! Чтобы гарантированно избежать проблем, тебе нужно на первом шаге временно сделать записи уникальными не только по позиции, но и по дате,
            // !!! чтобы они вообще не пересекались ни с какими существующими данными.
            //$placeholders = implode(',', array_fill(0, count($allIds), '?'));
            //DB::update("UPDATE {$table} SET position = (id * -1) WHERE id IN ({$placeholders})", $allIds);


            // __ ШАГ 1: Уводим в минус ТОЛЬКО те записи, где позиция реально будет обновлена
            if (!empty($idsForMinus)) {
                $placeholders = implode(',', array_fill(0, count($idsForMinus), '?'));
                DB::update("UPDATE {$table} SET position = (id * -1) WHERE id IN ({$placeholders})", $idsForMinus);
            }

            // __ ШАГ 2: Собираем финальный запрос
            $casesActionAt  = [];
            $paramsActionAt = [];

            $casesPosition  = [];
            $paramsPosition = [];

            $casesChange  = [];
            $paramsChange = [];

            foreach ($rows as $row) {
                if (isset($row['action_at'])) {
                    $casesActionAt[] = "WHEN id = ? THEN ?";
                    array_push($paramsActionAt, $row['id'], $row['action_at']);
                }

                if (isset($row['position'])) {
                    $casesPosition[] = "WHEN id = ? THEN ?";
                    array_push($paramsPosition, $row['id'], $row['position']);
                }

                if (isset($row['change'])) {
                    $casesChange[] = "WHEN id = ? THEN ?";
                    array_push($paramsChange, $row['id'], $row['change']);
                }
            }

            $setParts    = [];
            $finalParams = [];

            if (!empty($casesActionAt)) {
                $setParts[]  = "action_at = CASE " . implode(' ', $casesActionAt) . " ELSE action_at END";
                $finalParams = array_merge($finalParams, $paramsActionAt);
            }

            if (!empty($casesPosition)) {
                $setParts[]  = "position = CASE " . implode(' ', $casesPosition) . " ELSE position END";
                $finalParams = array_merge($finalParams, $paramsPosition);
            }

            // __ Интегрируем блок смены в итоговый
            // __ change обернуто в косые кавычки: `change` = CASE .... Это сделано обязательно, MySQL
            // __ change обернуто в двойные кавычки: "change" = CASE .... Это сделано обязательно, PostgreSQL
            // __ так как слово CHANGE является зарезервированной системной командой в SQL
            if (!empty($casesChange)) {
                $setParts[]  = '"change" = CASE ' . implode(' ', $casesChange) . ' ELSE "change" END';
                $finalParams = array_merge($finalParams, $paramsChange);
            }

            if (empty($setParts)) {
                return;
            }

            $wherePlaceholders = implode(',', array_fill(0, count($allIds), '?'));
            $sql               = "UPDATE {$table} SET " . implode(', ', $setParts) . " WHERE id IN ({$wherePlaceholders})";

            // __ Соединяем параметры: параметры CASE1 + параметры CASE2 + параметры WHERE
            DB::update($sql, array_merge($finalParams, $allIds));
        });
    }


    /**
     *  ___ Устанавливаем Статус СЗ Сборки по его содержимому
     * @param array $ids
     * @param bool $isSector __Что приходит на вход: Lines или Sectors__
     * @return void
     * @throws Throwable
     */
    public static function setAssemblyTaskStatus(array $ids, bool $isSector = true): void
    {
        if (empty($ids)) {
            return;
        }

        if ($isSector) {
            // __ Получаем список уникальных ID задач (AssemblyTask), которых коснулись изменения в секторах
            $taskIds = DB::table('assembly_task_line_sectors as sector')
                ->join('assembly_task_lines as line', 'line.id', '=', 'sector.assembly_task_line_id')
                ->whereIn('sector.id', $ids)
                ->distinct()
                ->pluck('line.assembly_task_id');
        } else {
            $taskIds = DB::table('assembly_task_lines')
                ->whereIn('id', $ids)
                ->distinct()
                ->pluck('assembly_task_id');

            // или
            //$taskIds = AssemblyTaskLine::query()
            //    ->whereIn('id', $ids)
            //    ->pluck('assembly_task_id')
            //    ->unique()
            //    ->values();

            // или
            //$taskIds = AssemblyTask::query()
            //    ->whereHas('assemblyLines', function ($query) use ($ids) {
            //        $query->whereIn('id', $ids);
            //    })
            //    ->pluck('id');
        }


        if ($taskIds->isEmpty()) {
            return;
        }

        // __ Загружаем задачи со всеми зависимостями для агрегации состояния
        $tasks = AssemblyTask::query()
            ->whereIn('id', $taskIds)
            ->with([
                'latestTaskStatus',
                'assemblyLines' => function ($q) {
                    $q->select('id', 'assembly_task_id', 'finished_at', 'false_at')
                        ->with(['sectors:id,assembly_task_line_id,finished_at,false_at']);
                }
            ])
            ->get();

        //$taskArray = $tasks->toArray();
        //$a         = 0;

        DB::transaction(function () use ($tasks) {
            foreach ($tasks as $task) {
                $totalFieldsCount    = 0;
                $finishedFieldsCount = 0;
                $falseFieldsCount    = 0;

                // __ Подсчитываем заполненность finished_at и false_at для ВСЕХ строк и их секторов в рамках задачи
                foreach ($task->assemblyLines as $line) {
                    // __ Проверка полей самой строки AssemblyTaskLine
                    $totalFieldsCount += 1;
                    if (!is_null($line->finished_at)) {
                        $finishedFieldsCount++;
                    }
                    if (!is_null($line->false_at)) {
                        $falseFieldsCount++;
                    }

                    // __ Проверка полей каждого сектора AssemblyTaskLineSector
                    foreach ($line->sectors as $sector) {
                        $totalFieldsCount += 1;
                        if (!is_null($sector->finished_at)) {
                            $finishedFieldsCount++;
                        }
                        if (!is_null($sector->false_at)) {
                            $falseFieldsCount++;
                        }
                    }
                }

                // __ Определяем целевой статус
                if (($finishedFieldsCount + $falseFieldsCount) === 0) {
                    $targetStatusId = AssemblyTaskStatus::ASSEMBLY_STATUS_CREATED_ID;
                } elseif ($finishedFieldsCount === $totalFieldsCount) {
                    $targetStatusId = AssemblyTaskStatus::ASSEMBLY_STATUS_DONE_ID;
                } else {
                    $targetStatusId = AssemblyTaskStatus::ASSEMBLY_STATUS_RUNNING_ID;
                }

                // __ Проверяем текущий статус (последний из pivot)
                $currentStatusId = $task->latestTaskStatus?->assembly_task_status_id;

                // Если статус изменился — привязываем новый статус в pivot
                if ($currentStatusId !== $targetStatusId) {
                    $task->statuses()->attach($targetStatusId, [
                        'set_at'     => now(),
                        'created_by' => auth()->id(),
                    ]);
                }
            }
        });
    }


    public static function test(Request|null $request = null): mixed
    {
        //$expense = self::getSectorExpense(738, AssemblyTask::ASSEMBLY_TASK_SECTOR_FOAM_LAYER);

        //self::setAssemblyTaskStatus();

        $a = 0;

        return 0;
    }
}
