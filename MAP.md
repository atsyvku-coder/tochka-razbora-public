# Маршрут по функциям

Точка входа в основной цикл — [run.php](src/main/sync/run.php.txt). Сопоставьте локальную регистрацию заказа с расчётом остатков, сохранением очереди, отправкой и последующей проверкой. Контекст вызывающих функций важен для вывода о повторном событии.

| Шаг | Файл | Точки входа |
| --- | --- | --- |
| Сканирование и учёт | [main/stock/revision-physical.php.txt](src/main/stock/revision-physical.php.txt) | [`physical_scan`](src/main/stock/revision-physical.php.txt#L182) · [`physical_issues`](src/main/stock/revision-physical.php.txt#L207) · [`physical_close`](src/main/stock/revision-physical.php.txt#L251) |
| Поиск кандидатов | [main/stock/revision-match.php.txt](src/main/stock/revision-match.php.txt) | [`revision_match_candidates`](src/main/stock/revision-match.php.txt#L137) · [`revision_match_exact`](src/main/stock/revision-match.php.txt#L166) · [`revision_match`](src/main/stock/revision-match.php.txt#L185) |
| Сборка витрины | [main/catalog/warehouse_catalog.php.txt](src/main/catalog/warehouse_catalog.php.txt) | [`warehouse_catalog_entry`](src/main/catalog/warehouse_catalog.php.txt#L179) · [`warehouse_catalog_merge`](src/main/catalog/warehouse_catalog.php.txt#L221) |
| Заказы | [main/sync/order-inbox.php.txt](src/main/sync/order-inbox.php.txt) | [`order_inbox_plan`](src/main/sync/order-inbox.php.txt#L95) · [`order_inbox_register`](src/main/sync/order-inbox.php.txt#L312) · [`order_inbox_review`](src/main/sync/order-inbox.php.txt#L389) |
| Склад и бронь | [main/sync/warehouse-stock.php.txt](src/main/sync/warehouse-stock.php.txt) | [`sync_warehouse_orders`](src/main/sync/warehouse-stock.php.txt#L156) · [`sync_warehouse_line`](src/main/sync/warehouse-stock.php.txt#L258) · [`sync_warehouse_shared_conflict`](src/main/sync/warehouse-stock.php.txt#L371) |
| Допуск к продаже | [main/sync/sale-admission.php.txt](src/main/sync/sale-admission.php.txt) | [`sale_admission_get`](src/main/sync/sale-admission.php.txt#L32) · [`sale_admission_check_live_listing`](src/main/sync/sale-admission.php.txt#L1566) |
| Сверка после отправки | [main/sync/stock-control.php.txt](src/main/sync/stock-control.php.txt) | [`stock_control_can_restock`](src/main/sync/stock-control.php.txt#L436) · [`stock_control_plan`](src/main/sync/stock-control.php.txt#L446) · [`stock_control_read_plan`](src/main/sync/stock-control.php.txt#L477) |
| Статус и текст | [main/card-and-stock.js.txt](src/main/card-and-stock.js.txt) | [`stockControlChannel`](src/main/card-and-stock.js.txt#L89) · [`stockControlRows`](src/main/card-and-stock.js.txt#L147) · [`buildListing`](src/main/card-and-stock.js.txt#L45) |
| Расчёт цены | [main/economy.cjs](src/main/economy.cjs) | [`intakeAmount`](src/main/economy.cjs#L3) · [`marketplaceEconomy`](src/main/economy.cjs#L8) |
| Резерв в эксперименте | [rebuild/src/orders.php.txt](src/rebuild/src/orders.php.txt) | [`importOrder`](src/rebuild/src/orders.php.txt#L11) · [`claimOrderUnit`](src/rebuild/src/orders.php.txt#L72) · [`pickOrderUnit`](src/rebuild/src/orders.php.txt#L83) |
| Возврат в эксперименте | [rebuild/src/returns.php.txt](src/rebuild/src/returns.php.txt) | [`requestReturn`](src/rebuild/src/returns.php.txt#L94) · [`inspectReturn`](src/rebuild/src/returns.php.txt#L205) |
| Очередь в эксперименте | [rebuild/src/stock-sync.php.txt](src/rebuild/src/stock-sync.php.txt) | [`planStock`](src/rebuild/src/stock-sync.php.txt#L15) · [`syncStep`](src/rebuild/src/stock-sync.php.txt#L53) |

## Минимальный пример

Первый артикул имеет два физических экземпляра. Один зарезервирован, второй удержан для проверки. Доступно ноль, хотя две витрины ещё показывают единицу. Второй артикул с похожей маркировкой имеет один свободный и один неподтверждённый экземпляр. У него доступна только одна деталь. Повтор одного события и ожидание возврата не должны увеличивать доступность.

Проверьте это условие на [вымышленных данных](examples/synthetic-stock.json). Это входные данные для анализа и ожидаемые результаты. Они не показывают факт ошибки или успешного прохождения сценария.
