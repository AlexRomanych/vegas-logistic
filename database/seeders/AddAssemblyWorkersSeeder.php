<?php

namespace Database\Seeders;

use App\Services\WorkersService;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AddAssemblyWorkersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $workers = [
            ['surname' => 'Алламурадов', 'name' => 'Хакберди', 'patronymic' => '', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003878'],
            ['surname' => 'Амосов', 'name' => 'Александр', 'patronymic' => 'Дмитриевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003450'],
            ['surname' => 'Аннаев', 'name' => 'Аманмаммет', 'patronymic' => '', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003861'],
            ['surname' => 'Астахов', 'name' => 'Никита', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003754'],
            ['surname' => 'Ашыров', 'name' => 'Аннаберди', 'patronymic' => '', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003874'],
            ['surname' => 'Ашыров', 'name' => 'Довран', 'patronymic' => '', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003879'],
            ['surname' => 'Бабаев', 'name' => 'Бегенч', 'patronymic' => '', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003868'],
            ['surname' => 'Балащенко', 'name' => 'Фёдор', 'patronymic' => 'Константинович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003393'],
            ['surname' => 'Бурмакин', 'name' => 'Максим', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '002989'],
            ['surname' => 'Буяновский', 'name' => 'Дмитрий', 'patronymic' => 'Михайлович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003674'],
            ['surname' => 'Велесницкий', 'name' => 'Василий', 'patronymic' => 'Павлович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003485'],
            ['surname' => 'Гордейчук', 'name' => 'Антон', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003786'],
            ['surname' => 'Гордейчук', 'name' => 'Кирилл', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003466'],
            ['surname' => 'Гупенюк', 'name' => 'Илья', 'patronymic' => 'Сергеевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003708'],
            ['surname' => 'Долиев', 'name' => 'Батыр', 'patronymic' => '', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003882'],
            ['surname' => 'Жолудев', 'name' => 'Евгений', 'patronymic' => 'Олегович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '002577'],
            ['surname' => 'Игнатенко', 'name' => 'Ярослав', 'patronymic' => 'Дмитриевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003275'],
            ['surname' => 'Игнатюк', 'name' => 'Кирилл', 'patronymic' => 'Андреевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003661'],
            ['surname' => 'Каленкович', 'name' => 'Кирилл', 'patronymic' => 'Фёдорович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '002484'],
            ['surname' => 'Карпук', 'name' => 'Максим', 'patronymic' => 'Сергеевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003725'],
            ['surname' => 'Каштанюк', 'name' => 'Олег', 'patronymic' => 'Григорьевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003429'],
            ['surname' => 'Коготько', 'name' => 'Артем', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '000337'],
            ['surname' => 'Коновалюк', 'name' => 'Сергей', 'patronymic' => 'Анатольевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '000137'],
            ['surname' => 'Кочергин', 'name' => 'Андрей', 'patronymic' => 'Святославович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '000483'],
            ['surname' => 'Кравчук', 'name' => 'Сергей', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003174'],
            ['surname' => 'Курлович', 'name' => 'Дмитрий', 'patronymic' => 'Юрьевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '000788'],
            ['surname' => 'Магеррамов', 'name' => 'Эмиль', 'patronymic' => 'Эльдарович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003509'],
            ['surname' => 'Малашевич', 'name' => 'Владислав', 'patronymic' => 'Сергеевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003824'],
            ['surname' => 'Малышец', 'name' => 'Юрий', 'patronymic' => 'Вячеславович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003699'],
            ['surname' => 'Мамонтов', 'name' => 'Михаил', 'patronymic' => 'Олегович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '000951'],
            ['surname' => 'Мельник', 'name' => 'Виталий', 'patronymic' => 'Николаевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '000461'],
            ['surname' => 'Михалевский', 'name' => 'Роман', 'patronymic' => 'Павлович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003433'],
            ['surname' => 'Носков', 'name' => 'Андрей', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003398'],
            ['surname' => 'Павлючук', 'name' => 'Алексей', 'patronymic' => 'Игоревич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003702'],
            ['surname' => 'Панько', 'name' => 'Олег', 'patronymic' => 'Иванович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003309'],
            ['surname' => 'Пивень', 'name' => 'Иван', 'patronymic' => 'Николаевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '000450'],
            ['surname' => 'Пилюк', 'name' => 'Дмитрий', 'patronymic' => 'Михайлович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003662'],
            ['surname' => 'Прокопович', 'name' => 'Андрей', 'patronymic' => 'Андреевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003873'],
            ['surname' => 'Прокошин', 'name' => 'Сергей', 'patronymic' => 'Сергеевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003121'],
            ['surname' => 'Пшеничный', 'name' => 'Алексей', 'patronymic' => 'Валерьевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003333'],
            ['surname' => 'Пшеничный', 'name' => 'Николай', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003789'],
            ['surname' => 'Рагимханов', 'name' => 'Межлун', 'patronymic' => '', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003883'],
            ['surname' => 'Раковский', 'name' => 'Александр', 'patronymic' => 'Николаевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003743'],
            ['surname' => 'Рубашевский', 'name' => 'Владимир', 'patronymic' => 'Игоревич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003437'],
            ['surname' => 'Степанов', 'name' => 'Денис', 'patronymic' => 'Владимирович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003390'],
            ['surname' => 'Суторма', 'name' => 'Игорь', 'patronymic' => 'Константинович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003685'],
            ['surname' => 'Томилов', 'name' => 'Виктор', 'patronymic' => 'Викторович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003426'],
            ['surname' => 'Тыцык', 'name' => 'Александр', 'patronymic' => 'Анатольевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '002802'],
            ['surname' => 'Фунт', 'name' => 'Максим', 'patronymic' => 'Васильевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003767'],
            ['surname' => 'Хомук', 'name' => 'Игорь', 'patronymic' => 'Николаевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '002751'],
            ['surname' => 'Хомук', 'name' => 'Леонид', 'patronymic' => 'Николаевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '000333'],
            ['surname' => 'Царь', 'name' => 'Владимир', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003844'],
            ['surname' => 'Чугунов', 'name' => 'Валерий', 'patronymic' => 'Валерьевич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003496'],
            ['surname' => 'Юнкевич', 'name' => 'Никита', 'patronymic' => 'Владимирович', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003404'],
            ['surname' => 'Юрчук', 'name' => 'Вячеслав', 'patronymic' => 'Игоревич', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '002943'],
            ['surname' => 'Ягмыров', 'name' => 'Амангелди', 'patronymic' => '', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003859'],
            ['surname' => 'Яйлымов', 'name' => 'Вепа', 'patronymic' => '', 'sector' => WorkersService::ASSEMBLY_SECTOR, 'code_1c' => '003860'],
            ['surname' => 'Антонюк', 'name' => 'Сергей', 'patronymic' => 'Владимирович', 'sector' => WorkersService::PACK_SECTOR, 'code_1c' => '000637'],
            ['surname' => 'Буза', 'name' => 'Руслан', 'patronymic' => 'Петрович', 'sector' => WorkersService::PACK_SECTOR, 'code_1c' => '003407'],
            ['surname' => 'Зубов', 'name' => 'Владимир', 'patronymic' => 'Евгеньевич', 'sector' => WorkersService::PACK_SECTOR, 'code_1c' => '003381'],
            ['surname' => 'Ильницкий', 'name' => 'Константин', 'patronymic' => 'Олегович', 'sector' => WorkersService::PACK_SECTOR, 'code_1c' => '000868'],
            ['surname' => 'Корогвич', 'name' => 'Владимир', 'patronymic' => 'Юрьевич', 'sector' => WorkersService::PACK_SECTOR, 'code_1c' => '003122'],
            ['surname' => 'Крук', 'name' => 'Сергей', 'patronymic' => 'Иванович', 'sector' => WorkersService::PACK_SECTOR, 'code_1c' => '002695'],
            ['surname' => 'Чернушевич', 'name' => 'Андрей', 'patronymic' => 'Васильевич', 'sector' => WorkersService::PACK_SECTOR, 'code_1c' => '000423'],
            ['surname' => 'Власов', 'name' => 'Павел', 'patronymic' => 'Николаевич', 'sector' => WorkersService::COVER_SECTOR, 'code_1c' => '000610'],
            ['surname' => 'Грицук', 'name' => 'Дмитрий', 'patronymic' => 'Сергеевич', 'sector' => WorkersService::COVER_SECTOR, 'code_1c' => '000889'],
            ['surname' => 'Пашкевич', 'name' => 'Владимир', 'patronymic' => 'Павлович', 'sector' => WorkersService::COVER_SECTOR, 'code_1c' => '000580'],
            ['surname' => 'Русаков', 'name' => 'Владимир', 'patronymic' => 'Николаевич', 'sector' => WorkersService::COVER_SECTOR, 'code_1c' => '000439'],
            ['surname' => 'Жиговец', 'name' => 'Дмитрий', 'patronymic' => 'Александрович', 'sector' => WorkersService::ASSEMBLY_DEPARTMENT_SECTOR, 'code_1c' => '003449'],
            ['surname' => 'Пиньковская', 'name' => 'Наталья', 'patronymic' => 'Васильевна', 'sector' => WorkersService::ASSEMBLY_DEPARTMENT_SECTOR, 'code_1c' => '003124'],
            ['surname' => 'Сачко', 'name' => 'Александр', 'patronymic' => 'Петрович', 'sector' => WorkersService::ASSEMBLY_DEPARTMENT_SECTOR, 'code_1c' => '002823'],
            ['surname' => 'Шахваладов', 'name' => 'Салех', 'patronymic' => 'Эмин Оглы', 'sector' => WorkersService::ASSEMBLY_DEPARTMENT_SECTOR, 'code_1c' => '003059'],
     ];

        DB::table('workers')->insert($workers);

        //DB::table('workers')->upsert(
        //    $workers,
        //    ['email'],       // По какому полю искать совпадение
        //    ['name', 'role'] // Какие поля обновить, если запись уже есть
        //);
    }
}
