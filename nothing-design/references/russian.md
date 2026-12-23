# Russian interface copy

Read this only when the interface is in Russian. Direct translation runs longer than English
and breaks buttons, tabs and tiles. Fix the wording before you touch the layout.

## How to shorten

Work in this order and stop as soon as the text fits:

1. **Take the plain word.** Авторизоваться → Войти. Осуществить поиск → Найти.
2. **Drop what the screen already says.** Уровень заряда батареи → Заряд. Under the heading
   «Звук», write «Звонок», not «Громкость звонка».
3. **Keep the verb or the object, not both.** Добавить в корзину → В корзину.
   Сохранить изменения → Сохранить.
4. **Let it wrap to two lines**, or give the control a full row.

Choose the shortest wording that is **clear without the original**. The English length is a
hint, not a limit to hit.

- Do not shrink the font, tighten the tracking or cut the text with an ellipsis.
- Do not invent stubs: «Настр.», «Увед.», «Сохр.». Accepted short forms are fine: мин, ч, с,
  ГБ, км, «Вкл.», «Выкл.», пн, вт, янв.
- Do not shorten away a consequence. A confirmation names the thing: «Удалить запись?» with
  the buttons «Удалить» and «Отмена», never «Да» and «Нет».
- Keep one term for one thing across the whole product. The project's existing terms win
  over this list.
- An icon-only control still needs a full `aria-label`: «Начать запись», not «Запись».

## Short terms

| Original | Write | Instead of |
|---|---|---|
| Save | Сохранить | Сохранить изменения |
| Cancel | Отмена | Отменить действие |
| Done | Готово | Завершить |
| Delete | Удалить | Произвести удаление |
| Edit | Изменить | Редактировать |
| Share | Поделиться | Отправить друзьям |
| Search | Поиск | Осуществить поиск |
| Try again | Повторить | Попробовать ещё раз |
| Undo | Вернуть | Отменить последнее действие |
| More | Ещё | Показать больше |
| Learn more | Подробнее | Узнать больше информации |
| Next, Back | Далее, Назад | Перейти к следующему шагу |
| Sign in | Войти | Авторизоваться |
| Sign out | Выйти | Выйти из аккаунта |
| Sign up | Создать аккаунт | Зарегистрироваться в системе |
| Forgot password? | Забыли пароль? | Восстановление пароля |
| Settings | Настройки | Параметры конфигурации |
| Notifications | Уведомления | Настройки уведомлений |
| Do not disturb | Не беспокоить | Режим «Не беспокоить» |
| Airplane mode | Авиарежим | Режим полёта |
| Flashlight | Фонарик | Включить фонарик |
| Brightness | Яркость | Яркость экрана |
| Sound | Звук | Настройки звука |
| Battery | Заряд | Уровень заряда батареи |
| Storage | Память | Внутреннее хранилище |
| Dark theme | Тёмная тема | Тёмный режим оформления |
| On, Off | Вкл., Выкл. | Включено, Отключено |
| Loading | Загрузка | Пожалуйста, подождите |
| Saved | Сохранено | Изменения успешно сохранены |
| Offline | Нет сети | Отсутствует подключение к интернету |
| Nothing here yet | Пока пусто | Здесь пока ничего нет |
| No results | Ничего не найдено | По вашему запросу ничего не найдено |
| Updated at 12:30 | Обновлено в 12:30 | Последнее обновление: 12:30 |
| Add to bag | В корзину | Добавить в корзину |
| Buy | Купить | Приобрести |
| Checkout | Оформить | Перейти к оформлению заказа |
| Out of stock | Нет в наличии | Товар временно отсутствует |
| Delivery | Доставка | Информация о доставке |
| Today, Yesterday | Сегодня, Вчера | Сегодняшний день |
| 5 min ago | 5 мин назад | 5 минут тому назад |
| 2 hours left | Ещё 2 ч | Осталось 2 часа |
| 41 of 64 GB | 41 из 64 ГБ | Использовано 41 ГБ из 64 ГБ |
| Feels like 7° | Ощущается как 7° | Температура по ощущениям 7° |

For a term outside the table, apply the four steps. «Undo» is «Вернуть» after a deletion;
use «Отменить» where nothing is brought back.

## Numbers and words

Russian nouns change with the number: 1 запись, 2 записи, 5 записей, 21 запись. On the web,
use `new Intl.PluralRules("ru")` (`one`, `few`, `many`) instead of an `if`. When space is
tight, put the noun first and avoid the problem: «Записи: 5».
