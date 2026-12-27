# LIVING WORLD NEXT — единый актуальный план
Обновлено: 2026-12-27. GitHub: `korotkowdoc-arch/living-world-next`, ветка `main`. Отдельный старый проект `living-world` не смешиваем.

## v0.61.0 — World Engine 2.0
- [x] PR #67–#76 объединены с main; JavaScript и SQL CI каждого PR прошли, добавлено 59 регрессионных тестов.
- [ ] CI релизного PR, проверка интеграционного сценария и рабочей публикации.
- Обзоры только для рассказчика: регулярные расписания, финансовая и производственная нагрузка, социальные круги, provenance знаний, конфликты, здоровье, правовые дела, наследство и исторические тексты. Не автоматизируют решения и не меняют канон. Без миграций, projectionEngineVersion 0.49.0.

## v0.60.0 — World Engine
- [x] PR #59–#65: семь модулей, 37 регрессионных тестов; отдельный CI и объединённый CI исходного интеграционного коммита прошли.
- [x] PR #66: CI релиза и merge; живой MCP-контекст трёх миров проверен. Независимая проверка публичного интерфейса не выполнена.
- Без изменения формата событий, схемы БД и исторических записей; версия проекций 0.49.0 сохранена.

## v0.59.0 — историческая память в меню
- [x] Candidate: reject narrative absence of residence including reverse Russian wording; distinguish unconfirmed housing prose from actionable destinations. Group same-source historical evidence without deleting notes, preserve alternative interpretations and distinct actor scopes. Explicit single-holder reviewed history expanded to property, relationships, skills; actor-scoped paging up to 480 notes in app/MCP; verify literal quote when source body available. No promotion to canonical current state.
- [ ] CI, merge, deployment and live menu verification; bounded review still may omit old rows.

## v0.58.0 — развитие личности и жизненный опыт
- [x] Candidate: per-character verified trajectory of persistent traits, motives, habits/skills/projects; first observation, latest source, actual changes and bounded history. Distinct accepted life episodes, never automatic causation. Connect turn, actor and focused reads, character state and psychology menu with native trajectory cards and source links. Preserve current traits before dropping long history under context budget; exact total/omitted history counts. Review persistent fields versus transient mood. NPC need estimate invalidated after long unobserved scene gap, same conservative day threshold as hero.
- [x] PR #54 merged (8e91761), JS/Chromium and SQL passed; deployed context read confirmed. [ ] Live play verification. No automatic psychological change or history rewrite.

## v0.57.0 — индивидуальная память персонажей
- [x] Candidate: per-holder current knowledge with accepted historical versions, exact topic ranking, unavailable content withheld from actionable perspective; outgoing attitudes, open commitments and accepted encounters; director-only differences in topic perspectives. Integrate turn, focused context and actor recall. Draft review flags topic duplicates and uncertain informant provenance. Incoming attitudes separated from own character context. Knowledge listing orders by latest source. Actor recall verifies annotations against loaded ancestry and rejects invalid or case-mismatched actor identity; forgotten content withheld in psychology too. Correct historical counts under partial ancestry and compact history before dropping current knowledge.
- [x] PR #53 merged (7730136); final JS/Chromium and SQL CI passed. [ ] Deployment and actual play verification. No inferred knowledge or historical state rewrite; semantic review remains narrator responsibility.

## v0.56.0 — причинно-следственная память
- [x] Candidate: bounded branch-local causal recall of unresolved/resolved consequences, exact incident references, response plans/results and explicit causal graph with original/latest sources; established links only expand relevance, claims remain attributed. Expose in next turn, focused context and existing consequence tool. Draft review flags possibly missed consequence updates and pending responses after resolution. No automatic closure or state mutation. Player task menu groups own consequences, response attempts and resolved archive; director graph remains separate.
- [x] PR #52 merged (98f0554); final JS/Chromium and SQL CI passed. [ ] Deployment and real story verification. Historical missing causal records are not retroactively created.

## v0.55.0 — фактические изменения реестров и актуальное состояние
- [x] Candidate: compare before/after projection across ten registries, including per-field state, both transfer legs, indirect outfit changes, repeated observations and explicit unknown. All recognized canonical MCP events now receive state preflight (legacy untyped world notes retain their previous path) and return validated projection delta after successful commit; reused receipts explicitly omit it. Identity review flags exact duplicate need/skill/open-plan/project/habit scopes without silently merging.
- [x] Candidate: focused recent current-state recall, source-preserving; growth project/rumor/cause routing corrected. Regression tests.
- [x] PR #51 merged (b68e9b5); final JS/Chromium and SQL CI passed. [ ] Deployment and actual play verification. No semantic completeness guarantee or retroactive rewriting.

## v0.54.0 — этапы заданий, активная память и контроль извлечения
- [x] Candidate: explicit child plan IDs use existing plan events and lifecycle; actual step checklist, count and source links. Parent/child completion independent; orphan steps remain visible. Priority influences child candidates. Focused active task recall independent of generic candidate budget. Exact query/ID matches take precedence over broad actor matches, context compaction retains stable IDs, and updated old records are ranked by latest source. When historical note scanning reaches its cap, source hits trigger targeted retrieval of older scene notes with explicit partial coverage.
- [x] Candidate: scene draft review flags possible missed updates to active tasks and missing/closed parents; per-occurrence extraction cues, ambiguous repeated evidence cannot silently certify coverage. No automatic fact inference or extra API.
- [x] PR #50 merged (de53a43); final JavaScript/Chromium and SQL checks passed. [ ] Deployment and real story verification. No SQL schema change; child relation is a derived view convention, not a separate DB constraint.

## v0.53.0 — трекер заданий и автоматическая синхронизация меню
- [x] Candidate: project accepted plan history as current tasks and archive; stable IDs, next step, obstacle, deadline, source links, no fabricated percentages. Include task transition IDs, stable record identities and affected sections in scene receipt and plan context in next-turn candidates. Extend narrator extraction guidance to update touched records rather than create duplicates.
- [x] Candidate: safe auto-refresh of open read-only menu after new cloud scene; preserves section, refuses dirty forms, dialogs, settings and branch changes; polling every 15 seconds. Regression tests added.
- [x] PR #49 merged (34af12e); final JavaScript/Chromium and SQL CI passed. [ ] Deployment and live gameplay verification.

## v0.52.0 — исторические сведения о здоровье, вещах и встречах
- [x] Candidate code: prevent absence-of-housing strings and rejected historical places from becoming destinations; long unobserved jumps yield unknown current needs rather than false critical forecasts; require observation before further time skip. Show separately reviewed health, calendar and inventory notes; keep ownership, appointments, diagnoses and scene history unchanged. Tests added.
- [x] Actual current story: 15 source-linked notes added to the latest already-saved scene, including five menu-classified records. No scene or choice changes.
- [x] PR #48 merged (6f51ea0); final JavaScript/Chromium and SQL CI passed. [ ] Deployment and actual play verification. No canonical historical backfill or automatic native-image transfer verified.

## v0.51.0 — заполнение меню из подтверждённой истории и синхронизация галереи
- [x] Found live mismatch: 28 scenes, 24 social contacts yet top-level contacts empty because episodes are not keyed worldFacts. Unify menu contacts with accepted social episode view, expose explicit recorded character goals as prioritizable tasks; source-linked historic own intentions and actual receipts with work context in dedicated sections (never retroactive shifts or ledger mutations). Clarify empty sections; route actual future state changes via narrator guidance.
- [x] Live Lia portrait already ready (manual upload). Native request returns explicit handoff and verification contract; narrator must not claim success without ready. Foreground gallery refresh on focus/visibility and every 15 seconds, preserves open cards; no document reload. Automatic generated-file handoff still requires host authorization; no invented file IDs, no paid APIs.
- [x] Source-backed review annotation categories for historical goals, work, interests and education; displayed separately from formal state. Existing goal priorities now enter narrator candidate ordering. Fixed first CI fixture issues (null source and English inflection). [x] 28 additional source-linked menu review annotations saved in 12 existing scenes of the active Harry/Lia story, covering historical work, education, interests and intentions. Scene head pinned on write; no canonical history mutation. [x] PR #47 merged (6962d46), Node unit/contract + Chromium smoke and SQL CI passed on fcf86bd. All 28 reviewed annotations re-read, 148 total notes; Lia portrait ready (2718915 bytes), active story 29 scenes, pending choice untouched. [ ] Published application and actual generated-file handoff verification. Historical reconstruction is a read-only view, not a full typed canonical backfill; semantic review remains needed.

## v0.50.1 — русская локализация меню
- [x] Shared Russian presentation dictionaries for field names, statuses, record kinds, needs, actions, and current live-world keys. Hide internal IDs, version fields and policy metadata; preserve names, titles, prose and canonical data. Localized visible errors and letter/gallery statuses. Tests added.
- [x] PR #46 merged (3502f9d), Node/Chromium and SQL CI passed. [ ] Published application/device verification. Arbitrary narrator-authored foreign-language prose remains unchanged; unknown enum values use a neutral Russian fallback.

## v0.50.0 — native application game menu
- [x] Grouped home directory, search across all 47 sections, favorites, direct section screens with back navigation, icon tiles and responsive style. No browser reload or hash routing for internal menu navigation. In-place source reader, journal, historical memory reader, direct settings and priorities. Automatically loads complete pinned structured memory when needed; one active snapshot cache. No automatic choice, fictional time or gameplay write.
- [x] Optional narrative intent forms separated from reading; duplicate action selectors removed. Lazy section galleries and CSP blob image support. Existing actual narrator remains ChatGPT; no paid API.
- [x] Browser smoke scenario for 47 sections, source modal, historical memory and actual preference RPC contract, no document navigation or unintended writes. [x] PR #45 merged (41c82f5); Node, Chromium smoke and SQL CI passed on 7647f63. Browser smoke used a synthetic backend and mobile viewport; all 47 sections, source reader, preference save and no document navigation verified. [ ] Published app verification and actual device visual test. Narrative actions still require ChatGPT, not a standalone narrator.

## Historical memory search
- [x] Actual active story historical review: 23/23 scenes, 120 separate unique evidence-backed historical notes saved and re-read. Live v0.49 projection confirmed: 9 recovered knowledge records; current head and pending choice unchanged. No canonical edits or retroactive payments.
- [x] Bounded thematic search of historical notes independent of actor, separate coverage counts, explicit partial/unavailable status and unverified short-name alias candidates; no inferred identity merges. Regression tests added.
- [x] PR #44 merged; Node and SQL CI passed. [ ] Deployment confirmation; real gameplay extraction test; verified canonical backfill and semantic contradiction review remain open. Existing v0.49 is playable without waiting for this candidate.

## v0.49.0 — смысловое сохранение и адресная память
- [x] Scene extraction protocol: full-scene semantic extraction by narrator, existing canonical domain schemas, supplemental isolated evidence-backed scene memory for claims/intentions/descriptions/uncertainty. Receipt and preflight domain routing, unclassified records and lexical review cues (not facts), coverage counts, focused old-source recall by actors/place/topic. No external AI API and no automatic inference into canon. Atomic note events stored with scene; no state or plan-completion effects.
- [x] SQL append guard for isolated note shape, duplicate note detection and prohibition as plan completion; JS/SQL regression tests. Existing saved scenes unchanged; historical annotation still separate and noncanonical.
- [x] Local source-offset cues (same domain in separate passages), ranked recall across long histories, shared draft/save extension validation, isolation from confirmed actor-history RPC. Final Node CI 45666908034 and SQL CI 45666908130 passed. Read-only audit: 23/23 existing scenes contain structured events, 437 total, including 189 legacy generic world records. Legacy exact-source recall now included in scene_memory_recall with lexical domain cues, no retroactive ledger changes. Actor history test fixtures extended for actual structured ancestry read. Nine historical knowledge_version=1 events were mislabelled type=world; all nine have the exact valid schema and literal evidence. Recover them only in derived JS projection, without altering original scenes or granting knowledge to other holders. JS and SQL reject future misrouted versioned knowledge.
- [x] PR #43 merged (1514ec8); migration 034 installed; production owner-RPC rollback assertions passed. Private guard confirmed, two worlds and 23 scenes unchanged. Initial live check still returned pre-v0.49 memory; deployment confirmation and real narration/scene save remain pending.
- [x] Live v0.49 projection and historical review confirmed. [ ] Actual semantic extraction during play and verified canonical backfill remain open.

## v0.48.0 — планы жилья и управление комнатами
- [x] Canonical measured room rectangles with floors, non-overlap, explicit door/passage/stair connections, current access/title epoch, no generated geometry. Own-room interactive floorplan and pinned room actions, with missing measurements visibly unknown. Migration 033 extends private SQL fold and tests. No real construction or expenditure without played evidence.
- [x] PR #42 merged (16d3da6); Node CI 45664567283 and SQL CI 45664567319 passed. Migration 033 installed; production owner-RPC rollback assertions passed, private guard confirmed, two worlds and 23 scenes unchanged.
- [ ] Published MCP floorplan field confirmed with 23 scenes and same pending choice. Device and gameplay verification, structural renovation projects and landlord authorization remain open.

## v0.47.0 — студенческая жизнь, спорт и культура
- [x] Canonical community events, invitations/RSVP/attendance, distinct results and communicated reports. Capacity, recorded team membership, immutable schedule, confirmed scores and actor-specific partial match statistics. Integrated with communities/education, calendar, NPC opportunities, menu intents, release and cache version. No automatic attendance, payment or invented scores.
- [x] Found and repaired old SQL whitelist blocking rooms/civic saves. Migration 032 extends actual owner RPC fold, private helpers, current memberships and office authority, immutable identity, room title revision, ballot tally, RSVP capacity, event outcomes and result reports. SQL rollback test exercises real nw_commit_scene. Knowledge boundary fixes: scores only if communicated; unreported cancellation preserves participant's known calendar.
- [x] PR #41 merged (835fa7d), Node CI 45663821339, SQL CI 45663821477 passed. Migration 032 applied to production; actual owner RPC rollback assertions passed and helper private. Live MCP community menu available with the same 23 scenes and pending choice.
- [ ] Real gameplay verification. Season scheduling and official league-specific ranking rules remain open.

## v0.46.0 — общественные институты
- [x] Seven canonical civic record types: recorded appointment/revocation, court case and handover, delivered notice, submission, decision, fixed-electorate motion, unique informed ballot. Existing institution/group/membership gate, immutable identities, separate decision before closure, verified quorum and vote outcome. No automatic sanctions or laws.
- [x] Own civic records and delivered notices in communities menu, NPC review opportunities without committing choices. Regression tests, app shell, release marker. Application preflight; specialized SQL parity remains open.
- [x] Initial Node CI 45656206722 and SQL CI 45656206741 passed. Additional fail-closed duplicate membership, assigned case access, visible menu actions and explicit ballot choice implemented with regressions; final Node CI 45656460671 and SQL CI 45656460618 passed; PR #40 merged (3941e19).
- [x] Live MCP read-only v0.46.0 civic menu available; original 23 scenes, head and pending player choice unchanged.
- [ ] Gameplay verification of v0.46.0. Appeals, jurisdiction-specific procedures, open debates, criminal networks and actual execution of decisions remain future work.

## v0.45.1 — комнаты и непрерывность
- [x] Room observations with stable area identity, purpose, walls/flooring/lighting, current title epoch, own-room menu, effective furniture, known condition, and image subjects; no implicit repairs or spending. Reconfirm after ownership changes. No new MCP tool or SQL schema.
- [x] Explicit tests of subscription visibility and academic assessment identity; ambiguous same-title modules no longer auto-match.
- [x] Fixed growing narrator prompt budget: complete schema instructions remain in narrator_workflow, connected/oversized prose prompt uses compact core guidance without truncating player rules; regression tests.
- [x] PR #39 merged (0aad93d); Node CI 45655801001 and SQL CI 45655800891 passed.
- [x] Live MCP read-only verification: rooms and operational queues available; 23 scenes, original head and awaiting_player unchanged.
- [ ] Gameplay verification. Floorplan rendering, lease permissions for structural work, autonomous institutional outcomes and asset backups remain open.

## v0.45.0 — Living Civilization: координация систем
- [x] Narrator-only coordination of overlapping canonical lessons, assessments, shifts and appointments, including teacher participation but not fictitious employer attendance. Bounded sweep, exact windows, no automatic action.
- [x] Aggregate unreviewed scheduled payments per payer/currency against recorded balance, with explicit unknowns and no debt or transfer assumption. Segment-scoped due queue with canonical sources, exact clock and pending-choice gate.
- [x] Integrated into prepareStoryTurn, PWA shell and checks. Unit regressions added; Node CI 45650053662 and PostgreSQL CI 45650053799 passed before integration; combined Node CI 45655104215 and SQL CI 45655104294 passed; PR #38 merged (f26aea2). Live read-only verification passed. No new database schema or tool discovery required.
- [x] Candidate ordering now respects global urgency tiers with fair category rounds; NPC initiative rotation accounts for accepted offscreen participation; bounded old-source callback anchors match exact active-ancestry participants/place/record or words. All remain proposals, not simulation outcomes. Regression coverage added.
- [x] Operational queues for actual submitted assignments, module/qualification review, property condition/current title, aggregate completed unpaid shifts and accepted service/production resource exposure. Own dashboard notifications and education/work/property menu data. Active subscriptions can motivate seeking issues, never imply delivery. Tests added; combined CI passed.
- [ ] Continue autonomous event resolution, institutional life, housing, media, deeper university simulation and full private asset backups. Existing menu settings and NPC psychology remain canonical; do not duplicate them.

- [x] Player-facing dashboard reports conflicts from its own existing calendar projection. No narrator-private records are exposed.

## v0.44.2 — совместимость визуального интерфейса и подтверждённые знакомства
- [x] Каталог портретов включает персонажей из подтверждённых общих эпизодов (world_depth.social.nodes), даже когда формальные contacts пусты. Возрастные признаки героя и явное обновление внешности имеют приоритет над старым промптом. Отсечены несколько ошибочно классифицированных жилищных статусов.
- [x] MCP picker: явное разрешение вызова save_chatgpt_illustration из UI, совместимость host callTool и MCP Apps bridge, доверенный переход в PWA, объяснение отсутствия file picker. Тесты регрессий.
- [x] PR #37 merged (8937389); Node CI 45650134484 and PostgreSQL CI 45650134412 successful. Current canonical appearance takes precedence; historical reference notes preserved only as secondary continuity context. Client discovery of all three native image tools confirmed.
- [ ] Cloud publication of 0.44.2 and real binary E2E in ChatGPT client still unverified. No paid API.

## v0.44.1 — перенос изображений ChatGPT без платного API
- [x] Официальный MCP file parameter save_chatgpt_illustration: реальный авторизованный файл из ChatGPT Library, временная HTTPS ссылка files.oaiusercontent.com, ограничение 8 МБ, проверка формата, запрет произвольных URL/redirect и перезаписи. Передача байтов в существующий приватный Storage с OAuth пользователя, finalize подтверждает наличие. Повторная отправка идентичных байтов безопасна, иной файл не заменяет готовый.
- [x] read_world_illustration_image возвращает реальные пиксели из приватного Storage как MCP image content для повторного просмотра/референса в совместимых клиентах. open_visual_upload — встроенный MCP Apps виджет выбора файла из Library, либо локального файла через host upload; fallback PWA. Ресурс защищён OAuth, никаких внешних скриптов/платной генерации. Рассказчик использует ChatGPT Images, затем сохраняет фактически доступный файл; не придумывает ID/URL.
- [x] Никаких API-ключей генерации, внешних платных сервисов или автоматизации приватных endpoint. Не меняет сцены, игровые часы и выбор. Схема БД 031 остаётся прежней.
- [x] PR #36 merged (694f8c9); Node CI 45640763667 и PostgreSQL CI 45640763424 успешны. Read-only проверка: 23 сцены, прежний head и awaiting_player, 47 разделов; облачный MCP ещё возвращал v0.44.0 (без native transfer).
- [x] Облачная v0.44.1 подтверждена: native reader, native save guidance, 47 разделов, 23 сцены, тот же head/awaiting_player.
- [ ] E2E настоящий файл из ChatGPT в рабочий Storage и отображение виджета на конкретном клиенте. Host fileParams и Library picker опциональны; если ChatGPT не передаёт только что сгенерированный файл, нужен явный выбор в виджете. Точный хост загрузки ограничен files.oaiusercontent.com. 
   
## v0.44.0 — визуальная библиотека мира
- [x] Приватное Storage-хранилище изображений до 8 МБ, PNG/JPEG/WebP, метаданные, подтверждённая сцена/ветка, subject_kind/subject_id, постоянные признаки внешности, референсы, статусы pending/ready/archived. Независимо от канонических событий и текущего выбора игрока. Историческая ветка не получает изображения из альтернативного будущего.
- [x] 47 разделов: Иллюстрации, Портреты, превью в фотоальбоме, персонаже, гардеробе, инвентаре, книгах/газетах, местах, ритуалах и существах. Выбор подтверждённого объекта, промпт, загрузка файла/вставка из буфера, повторное чтение приватного изображения, настройки частоты и стиля. Сохранение ранее созданных образов и рекомендация референсов; версии — отдельные immutable assets.
- [x] MCP list_world_illustrations/get_visual_profile/request_world_illustration/get_world_illustration/attach_world_illustration; контекст и указания рассказчику. Заявка не равна генерации. Встроенный генератор ChatGPT используется в чате, но его байты не передаются автоматически в MCP; реальный файл пока прикрепляется по ссылке в PWA. Никакого отдельного платного API или фоновой генерации.
- [x] Миграция 031, RLS таблиц и приватного bucket, только подготовленный путь, finalization проверяет наличие объекта и метаданные, нет upsert готовых картинок. Node и SQL regression tests добавлены. SQL CI использует имитацию metadata Storage, не настоящий файловый API.
- [x] PR #35 merged (d5cd6b1); Node CI 45638511126 и PostgreSQL CI 45638511119 успешны. Миграция 031 установлена, bucket приватный, 8 МБ, 3 storage policy, anon prepare закрыт. Облачный rollback подтвердил reservation, отказ finalize без файла и изоляцию другого пользователя; 0 тестовых assets осталось, 23 сцены неизменны. Живой MCP: layout 11, 47 разделов, visuals.available=true, 30 подтверждённых объектов, доступен list_world_illustrations; текущий head и awaiting_player сохранены.
- [ ] Реальная загрузка/просмотр бинарного изображения в PWA на устройстве. Архивы мира пока не включают бинарные изображения; автоматическая передача байтов из ChatGPT, уборка осиротевших storage blobs после удаления мира и анимированные фотографии остаются отдельными задачами.

## v0.43.0 — наследственные дела, общее казначейство, транзакционная защита
- [x] 6 типов wealth: наследственное дело, наследник, распоряжение об активе, казначейство, членство, платёж. Наследование денег, предметов, недвижимости через settled zero-price estate_sale и инвестиционных лотов через lot_transfer inheritance. Подтверждённое основание, согласие, отдельный принятый перевод/передача, запрет повторного распределения одного актива в деле, закрытие после завершения распоряжений.
- [x] Отдельный реальный счёт treasury:<ID>, валюта, взносы и расход/вывод только с записанными полномочиями, proposed/approved/settled, баланс из обычной экономики. Взносы и расходы не создаются автоматически. Доступ только участникам действующего хозяйства; сырые движения зарезервированного счёта отклоняются прикладной проверкой.
- [x] 45 разделов, проверяемые действия/ID, инициативы NPC, PWA/MCP, регрессии.
- [x] Миграция 030: барьер в nw_commit_scene под существующими блокировками/проверками владельца, применяется и к ревизиям через commit. Проверяет envelope и принадлежность системе, известные виды, структуру оглавления, неизменяемость текста главы по ancestry, предшествующие точные ссылки на деньги/запасы и их уникальность, зарезервированные treasury движения. Закрытый helper. Это НЕ полная SQL parity всех переходов, полномочий, складских рецептов, медицинских и научных правил. Старые архивы не переписываются. Отдельные rollback-тесты direct RPC.
- [x] PR #34 merged (ccfea6c), Node CI 45628872461 и PostgreSQL CI 45628872422 успешны. Миграция 030 установлена в рабочей БД после точного сравнения прежнего тела nw_commit_scene; облачные read-only проверки guard (невалидная версия, повтор главы, неаннотированный перевод), закрытых grants и включения в commit успешны. 2 мира/23 сцены без изменения.
- [x] Облачный MCP v0.43.0: layout 10, 45 разделов, wealth, documents и get_document_authoring, head 567fb460-c81c-4f59-978c-e800c4f667b5, awaiting_player; durable reused_scenes=23/replayed_scenes=0.
- [ ] Проверка на устройстве и реальный игровой сценарий; полная SQL parity сложных переходов, масштабные замеры и самостоятельные экологические/экономические изменения в рамках сыгранной перемотки остаются.
 
- [x] Интегрировано поверх v0.42.1, сохранены все 43 старых раздела, authoring/читалка/письма и ограниченный контекст.

## v0.42.1 — сохранённые материалы, читалка и точная почта
- [x] Единый формат PR #31, без дублирующего хранилища. PR #32 закрыт как альтернативная реализация; недостающие улучшения перенесены в canonical document_version.
- [x] Отдельное get_document_authoring для рассказчика: перед первым чтением/созданием главы возвращает точный ранее сохранённый текст или маркер отсутствия; письма по letter_id. Текущий head/rules/actor, доступ, неполная история проверяются. Повторный просмотр уже прочитанной главы после возврата книги/отзыва доступа сохраняется; неизвестные главы скрыты.
- [x] 43 раздела, выделены конспекты, каталоги, медицинские карты, банковские документы, альбомы (текстовые). Читалка и почта в PWA, полный текст ответа/нового письма отдельными полями до 5000 символов, снятие закладки, ограничение длинных глав в кратком narrator context.
- [x] PR #33 merged (0b3a96f), Node CI 45627747442 и PostgreSQL CI 45627747410 успешны. Облачная v0.42.0 подтверждена: layout 8, 38 разделов, 23 сцены и текущий выбор без изменений.
- [x] Облачный MCP v0.42.1 подтверждён (layout 9, 43 раздела, get_document_authoring).
- [ ] Реальные испытания. Альбомы без бинарных изображений; интерфейс приложения передаёт намерения в чат. SQL-валидация исторических расширений по-прежнему отдельное ограничение.
 
## v0.42.0 — интерактивные материалы мира
- [x] Единая branch-local система document_version=1, 10 типов: документ, неизменяемое издание с оглавлением, неизменяемый полный текст главы, доступ, чтение, закладка, заметка, рецензия, авторская выплата, связь с игровым объектом. Новое издание с новым ID сохраняет старое; полный текст до 16000 символов на главу, до 100 глав в оглавлении; длинные книги материализуются постепенно.
- [x] Библиотека, документы, личный архив, рукописи/публикации; газеты и почта встроены в существующие разделы. 38 разделов. В приложении поиск на странице, оглавление, переходы, полное чтение, конспекты, реакция, закладки, заметки, выбор точных ID для действий, авторские выплаты/рецензии, входящие/отправленные письма, пагинация. Действия передаются в ChatGPT, не выполняются кнопкой автоматически.
- [x] MCP get_world_document для точной главы с проверкой текущего head/rules/игрока/доступа; существующий get_world_context содержит метаданные и ссылки на источники; доступный старому подключению fallback через get_story_scene и проверку видимости. Инструкция рассказчику: в сцене краткое содержание и эмоции, полный текст в событиях. Прочитанное повторно просматривается без времени; непрочитанное требует сыгранного чтения. Публичность не означает знание. Книги и теории не выдают знания/навыки автоматически. NPC могут выбирать чтение.
- [x] JS preflight и регрессии, отдельные денежные переводы для royalties. Существующая память/снимки 0.37.0 без смены формата. Новых вымышленных книг и писем в активное сохранение не внесено. Книги пока текстовые, не графический альбом. Нет автономного генератора текста в PWA. Специализированная SQL-валидация новых расширений остаётся ограничением.
- [x] PR #31 merged (a16b8bf), Node CI 45626953285 и PostgreSQL CI 45626953308 успешны.
- [ ] Облачный MCP пока возвращает layout 7 / 34 раздела; публикация v0.42.0 и проверка PWA/чата в реальной игровой сессии не подтверждены. Read-only проверка сохранила 23 сцены, head 567fb460-c81c-4f59-978c-e800c4f667b5 и awaiting_player.

## v0.41.0 — магическая цивилизация
- [x] 20 новых видов magic-society записей. Ритуальный протокол и сеанс, индивидуальные приглашения/согласие, упорядоченные этапы с точными материальными затратами и отдельным итоговым кастом. Незавершённый/неудачный ритуал не считается успешным.
- [x] Реагенты, неизменяемые формулы, партии зелий: отдельный принятый stock_operation produce/consume, совпадение количества, единиц, держателя, исключение повторного использования. Проверка материалов в меню. Зачарование/обслуживание с предметом во владении и отдельным кастом.
- [x] Виды, места обитания, наблюдения популяций, встречи/исследование/помощь. Не генерирует рост численности, добычу или изменения среды автоматически.
- [x] Клиники, вместимость, госпитализация, выписка, допуски на базе завершённых образовательных программ, проверка действующего допуска и квалификации при привязке проведённой процедуры. Данные пациента ограничены участниками.
- [x] Лаборатории с существующей группой, приглашения и членство, патент по подтверждённому исследованию, заявка/выдача/прекращение, лицензия с отдельным принятым денежным переводом при оплате. Не создаёт деньги и монополию автоматически.
- [x] Пять разделов (34 всего), поиск/избранное, действия с ID и проверкой статуса, источники, пагинация, контекст NPC, инициативы по ритуалам/алхимии/экологии/клиникам/науке/патентам. Авторские заготовки новых существ, реагентов, специализаций и ритуалов — только идеи, не канон.
- [x] Прикладная проверка новых событий в существующем preflight, производная история с учётом принятых stock/item/money событий. Ядро replay/snapshot 0.37.0 не изменяется. Не полностью механизированы требования и согласие в художественном тексте, юрисдикции и выдача патентов.
- [x] PR #30 merged (3234356); Node CI 45612194879 и PostgreSQL CI 45612194753 успешны. До merge облачный MCP подтверждал v0.40.0, layout 6, 29 разделов, авторские магические заготовки, 23 сцены и неизменный ожидающий выбор.
- [x] Облачный MCP подтвердил v0.41.0: layout 7, 34 раздела, магические авторские заготовки; 23 сцены, head 567fb460-c81c-4f59-978c-e800c4f667b5, awaiting_player и durable reused_scenes=23/replayed_scenes=0 сохранены (read-only).
- [ ] Реальные игровые испытания и проверка PWA на устройстве; специализированная SQL проверка расширенных событий остаётся отдельным техническим ограничением. Не реализована автономная симуляция популяций и автоматическое завершение работ.

## v0.40.0 — собственная магия, целительство и расширение капитала
- [x] 13 видов канонических magic-записей: tradition, technique, training, research, reserve, casting, artifact, condition, diagnosis, therapy, course, treatment, law. Собственные школы, техники, ограничения и стоимость; магический ресурс только при явном наличии в мире. Уровни владения, экспериментальные исследования, подтверждение открытия после испытания, расход ресурса и отдельные исходы каста.
- [x] Магическая клиническая система: собственные болезни, причины, наблюдения, тяжесть, гипотеза/диагноз/рецидив, методы, предложенный/принятый/активный курс, отдельные процедуры. Неудавшийся каст не равен успешной процедуре, курс не равен выздоровлению. Диагноз пациента не раскрывается без patient_informed; частные данные целителя отдельно.
- [x] Условный авторский справочник 14 направлений, 30 оригинальных техник, 10 вымышленных заболеваний, основы и учреждения; включается в narrator context для магических миров. Это идеи, не канон и не знания героя. Не привязан к заклинаниям Роулинг.
- [x] Магия/магическая медицина в меню и карточках, 29 разделов, проверяемые действия, NPC исследования/практика/целительство/восстановление; бюджетированный контекст.
- [x] Вторичная продажа целого лота, дарение/наследование с явно описанным основанием, сохранение общего количества выпуска. Кредиты и займы с фиксированной согласованной суммой, выплата через distinct transfer, погашение и запрет переплаты. Не начисляет деньги/проценты автоматически.
- [x] JS preflight и независимые производные проекции для новых событий, без изменения ядра snapshot 0.37.0; тесты. Специализированных SQL проверок новых событий пока нет, прямой обход прикладного preflight не защищён теми же правилами; неверные расширенные записи игнорируются производной проекцией. Требования техники, согласие и правовые основания проверяются по сцене рассказчиком, не полностью механически.
- [x] PR #29 merged (3faf33f), Node CI 45606626522 и PostgreSQL CI 45606626445 успешны. До merge облачный MCP подтвердил layout 5 / 27 разделов, 23 сцены и ожидающий выбор сохранены.
- [ ] Облачная проверка v0.40.0 и реальная игровая сессия. Далее: SQL-валидация и нагрузка; сложные ритуалы с отдельными участниками, ингредиентами/запасами и этапами; отдельные целительские квалификации, оборудование и клиники; наследование денег/недвижимости и сложные наследственные дела; совместные бюджеты с отдельным казначейством. 

## v0.39.0 — капитал, структурированные мотивы, издания и координаты
- [x] Отдельные typed advanced записи в обычных canonical world events: instrument/lot/distribution, motive, channel/edition/subscription, map_point. Производная проверяемая проекция не меняет формат основного replay/snapshot 0.37.0.
- [x] Инструменты с лимитом выпуска и котировкой, покупка и выкуп целого лота, отдельная выплата, точные деньги, уникальный принятый перевод в той же сцене. Реализованный результат и известная оценка по валюте, реестр выпущенных лотов. Никакого автоматического дохода или оценки неизвестной цены.
- [x] Мотивы с постоянными ID, видами, интенсивностью и состояниями; независимые интересы, страхи, амбиции, конфликты. Контекст рассказчика и возможности пересмотра.
- [x] Редакции, издания, подписки, собственное знание издания через отдельный knowledge с точным topic/channel. Инициативы публикации и капитала без автоматических событий.
- [x] Координаты условной карты, отдельные карты по map_id, SVG и выбор точки, запрет придумывать координаты. Пагинация хронологии и новых разделов с проверкой head/rules при чтении следующей страницы MCP.
- [x] 27 разделов меню, действия с проверкой ID и владения; приложение и MCP preflight новых записей. Приватные котировки/издания не раскрываются. Регрессии.
- [x] PR #28 merged (340529f), Node CI 45605402934 и PostgreSQL CI 45605402971 успешны.
- [ ] Облачная публикация, реальный игровой и iPhone тест. Ограничение: advanced правила проверяются прикладным preflight и производной проекцией; SQL RPC сам не реализует новую специализированную валидацию, поэтому сторонний прямой RPC может сохранить неподходящую аннотацию, которая игнорируется advanced проекцией. Только целые лоты и выкуп эмитентом; не биржевой стакан, кредитный риск и вторичный рынок. Нет фоновой симуляции.

## v0.38.0 — глубина мира, HUD и персонализация
- [x] HUD показывает записанные уровни потребностей и отдельно прогноз, быстрые действия и уведомления открывают соответствующий раздел. Нет придуманных процентов.
- [x] Локальные настройки темы, плотности, текста, состава HUD, избранных разделов и последнего раздела; поиск по разделам и названиям действий. Только UI, не игровая память.
- [x] Психология: ценности, мотивы, отдельные убеждения, хронология опыта и возможность самостоятельного осмысления. Новые свойства личности не выводятся автоматически.
- [x] Направленная сеть знакомств, подтверждённые совместные эпизоды и связи; инициатива представления через посредника учитывает записанные границы. Схема известных мест без выдуманных координат.
- [x] Новости игрока из собственных записанных знаний; отдельная режиссёрская хроника принятых изменений мира, инициатива добровольной передачи сведений без автоматического распространения. Хронология персонажа с источниками.
- [x] Финансовый обзор записанных потоков по валютам и месяцам, остатки, соглашения, предприятия и поставки; инициативы финансового пересмотра. Не вычисляет доходность инвестиций или стоимость активов, не создаёт новых финансовых инструментов.
- [x] Новые разделы psychology/network/news/timeline/map, интеграция в MCP, приложение и контекст рассказчика. Формат replay 0.37.0 без изменений.
- [x] PR #27 merged (20fe483), Node CI 45600833066 и PostgreSQL CI 45600833055 успешны. До merge опубликованный MCP подтвердил layout 3 / 21 раздел, 23 сцены, durable snapshot reused_scenes=23.
- [ ] Публикация v0.38.0, тест физического устройства и реальная игровая сессия. Далее: полноценные инвестиционные/имущественные механики, более детальные структурированные мотивы и публичные новостные каналы, пагинация большой хронологии, полная карта при наличии записанных координат. 

## v0.37.4 — мобильное меню и навигация
- [x] Вкладки мира сохраняют DOM панели навигации и горизонтальное положение; переключение сохраняет положение над панелью или открывает новый раздел от панели, а не от начала страницы. Sticky-навигация и отдельный контейнер раздела.
- [x] Игровое меню в приложении: обзор, 21 раздел, выбор подтверждённого управляемого героя, собственные записи, настройки и до трёх приоритетов ветки через существующий атомарный RPC, действия как копируемые намерения в ChatGPT.
- [x] Увлечения, жизненные цели, сообщества в MCP/приложении: собственные предпочтения, антипатии, привычки, занятия, проекты, членства; проверки принадлежности и состояния записи, без скрытых NPC-линий.
- [x] Карточка персонажа и режиссёрский раздел показывают долгосрочную жизнь, изменения личности, инициативы NPC, этап перемотки; источники и ограничения памяти.
- [x] Проверки навигационного расчёта и приватности/контрактов меню.
- [x] PR #26 merged (40e415c), Node CI 45599500691 и PostgreSQL CI 45599500755 успешны. Исправлен регрессионный лимит объёма инструкций рассказчика.
- [ ] Публикация, проверка физическим iPhone и реальная игровая сессия. Действия в приложении передаются в ChatGPT, не запускают рассказчик автоматически. Формат проекции и SQL не меняются.

## v0.37.3 — долгосрочная жизнь NPC и этапы игрового времени
- [x] Единый индекс личных интересов, антипатий, привычек, навыков, целей/планов/проектов, независимых сюжетных линий, групп/семейных связей/работы и фактически записанных пережитых событий. Отдельные причинные утверждения с источниками; навык не считается увлечением, совпадение интересов не означает знакомства.
- [x] Инициативы личных проектов по известному интересу и совместных занятий по точному совпадению записанных интересов. Учитываются собственные антипатии, обе границы контакта, незакрытые приглашения/встречи, существующие планы и сюжетные линии. Не создают новых событий без сцены.
- [x] get_character_state.long_life и шесть категорий actor_context.life_* с ограничениями объёма, источниками, числом пропусков. Пережитый опыт и причины отделены от намерений и личных чувств.
- [x] background_time_review делит длительный переход на сегменты по текущему темпу/ограничению игрока; даты в текущем сегменте, дальнейшие сроки, повторяющиеся занятия, необязательные инициативы разделены. При pending choice продвижения нет. NPC-инициативы исключают даты за пределами сегмента и пересчитывают окна повторных обязанностей; прогноз потребностей использует ближайший сегмент, не конечную дату.
- [x] Регрессии профиля, независимых интересов, приватных границ, источников причин, длинного перехода и линейного числа кандидатов на 1000 участников.
- [x] PR #25 merged (e77ec26), Node CI 45596773213 и PostgreSQL CI 45596773315 успешны.
- [ ] Облачная публикация v0.37.3, реальные игровые сценарии и нагрузочные измерения.
- [ ] Следом: новые явно типизированные индивидуальные интересы при необходимости (сейчас используются существующие preference/aversion/habit), комплексное игровое испытание и измерение нагрузки.
- События и SQL replay не меняются, формат снимков 0.37.0 совместим. История не симулируется автоматически вне игрового хода.

## v0.37.2 — потребности NPC, знакомства и история личности
- [x] Обзор наблюдаемых urgent/critical потребностей всех персонажей и условный прогноз из точного игрового времени (один проход по хронологии), без автоматического удовлетворения или изменения состояния. Неопределённые интервалы не дают прогноз.
- [x] Отдельные инициативы по существующим направленным отношениям и принятым эпизодам; учитываются обе записанные границы, ожидающие приглашения/встречи и недавние контакты. Входящее отношение не становится взаимным.
- [x] Возможные новые встречи из подтверждённых общих расписаний и групп, не более одного кандидата на участника по ограниченной выборке; знакомство и присутствие не устанавливаются автоматически.
- [x] История явно изменённых полей личности с предыдущим и новым значением и источниками, исключение отклонённых событий, сверка с канонической проекцией. В контексте рассказчика и get_character_state. Никакого автоматического изменения темперамента или чувств.
- [x] Регрессии на хронологию, границы, независимость игрока, ошибочные источники и новые контакты.
- [x] PR #24 merged (0c5dfcb), итоговый Node CI 45595071666 и PostgreSQL CI 45595074445 успешны. Без миграции, формат replay 0.37.0 сохранён.
- [ ] Публикация MCP, реальная игра и нагрузочные измерения.
- [ ] Далее: явные интересы и причины изменения личности, распределение долговременных сюжетных линий, игровые и облачные испытания.

## v0.37.1 — самостоятельная профессиональная и социальная жизнь NPC
- [x] Отдельные инициативы каждого участника открытого спора, активной профессиональной/институциональной группы, наставника, работодателя и контрагента. Не создают фактов, не принимают решения за героя.
- [x] Схожие работающие предприятия в одном записанном месте дают ограниченные кандидаты адаптации/сотрудничества/конкуренции, без выдуманного спроса, вражды и знания цен. Линейное число кандидатов, до трёх соседей на кандидата.
- [x] Наблюдаемые индивидуальные привычки учитываются и из поля character.habit, если нет структурированных записей привычек. Частота не расписание.
- [x] Дедупликация инициатив, срочные обязанности впереди, выполнимые дела раньше заблокированных, ротация персонажей внутри приоритета.
- [x] Тесты отдельных ролей, исключения игрока, неполной истории, отсутствия побочных записей и масштабирования на 1000 предприятий добавлены.
- [x] История совпадающих по точному имени и участнику занятий с источниками, уменьшение повторов в тот же игровой день, отсутствие дублирования уже запланированной активности. Совпадение не доказывает частоту привычки.
- [x] Обзор рынка поставщика по записанным текущим заявкам, принятым заказам, завершённым/отменённым услугам за последние семь игровых календарных дней; отдельный счётчик неизвестных дат. Проверяются реальные запасы активного рецепта. Нет вычисленного спроса или автоматического изменения цены.
- [x] Участники активного/оспариваемого последствия получают отдельные возможности ответить, без повторения существующего плана и с обязательной проверкой осведомлённости; не предполагаются виновность, прощение или результат.
- [x] Версия формата снимков закреплена отдельно от выпуска рассказчика, восстановлена межперсонажная очередность. CI исправлений успешен, итоговый пакет проверяется отдельно.
- [x] PR #23 merged (11c0984), итоговый Node CI 45594574909 и PostgreSQL CI 45594574867 успешны. Схема событий и движок replay не меняются; миграция/перевыпуск Edge Function не нужны.
- [ ] Опубликованный MCP, авторизованная игровая проверка и измерения облачной нагрузки.
- [ ] Далее: реальные игровые сценарии профессиональных сообществ, устойчивый учёт выполненных привычек и независимых реакций рынка, облачная нагрузка, iPhone.

## v0.37.0 — постоянные снимки JS-проекции
- [x] Закрытое хранилище nw_projection_snapshots: отдельная проекция из канонической ancestry, scope owner/world/branch/head/engine; максимум 4 снимка по 4 MiB на мир, удаление вместе со сценой/веткой/миром. Нет клиентского доступа к таблице и RPC. Миграция 029.
- [x] Edge Function nw-projection-snapshot проверяет реальный токен через Auth, самостоятельно читает текущий head и суффикс от совместимой точки через service-only RPC; пользователь не передаёт состояние. Генерация от 16 сцен, новый снимок при 64 новых сценах, до 5000 сцен за реконструкцию и 50000 в общей цепочке. Снимки не заменяют канон и не являются полномочием записи.
- [x] Worker на холодном чтении проверяет полученную точку по уже независимо загруженной ancestry; локальный кэш приоритетен, при сбое/неподходящей версии полный replay. Повторная проверка head и ветки даже при таймауте. Метрики projection_cache: source, reused_scenes, replayed_scenes.
- [x] JS-регрессии 3000 сцен, cold-start, неверная цепочка/версия, запрет произвольного состояния, fallback; SQL-изоляция, суффикс и лимит хранения.
- [x] PR #22 merged (a4c8fe4), Node CI №245 и PostgreSQL №144 успешны. Миграция 029 установлена, облачный rollback пройден, RPC и таблица закрыты authenticated; Edge Function ACTIVE v1 с исходниками закреплённого коммита 05d493e, собственная проверка Auth. 2 мира/23 сцены сохранены.
- [x] Опубликованный авторизованный MCP: projection_cache.source=durable, reused_scenes=23, replayed_scenes=0. В базе одна сохранённая точка engine nw-js-0.37.0 на 23 сцены; 18 разделов и ожидающий выбор сохранены.
- [ ] Нагрузочные измерения на тысячах реальных облачных сцен, игровые действия/iPhone.
- [ ] Далее: нагрузочные измерения на облачной истории, профессиональные сообщества и конкуренция, индивидуальные привычки NPC, комплексный игровой тест. Снимки ускоряют replay, но Worker всё ещё читает каноническую ancestry для проверки и источников. При изменении версии движка Edge Function нужно перевыпустить из того же кода; несовместимые версии не используются.

## v0.36.0 — семейная история и совместные долгосрочные цели
- [x] child_birth: отдельная запись ребёнка с датой игрового рождения, завершённым семейным событием той же сцены и подтверждённым bond parenthood. Та же дата сохраняется в character.birth_date, последующее изменение заблокировано. Возраст вычисляется по игровому календарю, неизвестная/предшествующая дата не даёт возраста. Для близнецов нужны отдельные записи событий рождения; не генерируем детей и родство автоматически.
- [x] child_milestone: наблюдаемые этапы ухода, обучения, дня рождения и развития со своим семейным событием и датой сцены; не начисляют навыки, самостоятельность или взросление автоматически. Раздел отношений показывает собственную семейную историю.
- [x] shared_goal: фиксированная цель с 1–12 шагами, приглашение, явное согласие/отказ и выход участника, отдельное выполнение шагов с фактическим activity/family_event, явное закрытие после всех шагов. Без другого принявшего участника нельзя активировать/завершить цель. Нет автоматических общих денег, согласия или успеха.
- [x] Меню отношений/дел, уведомления, календарь, ограничения перемотки, независимые инициативы участников. Миграция 028 проверяет дату непосредственно в nw_commit_scene, а связи — в каноническом life guard; тесты JS/SQL и инкрементальной проекции.
- [x] Сокращены дубли схем и правил меню в подсказке рассказчика без увеличения установленного лимита.
- [x] PR #21 merged (3789eba), Node CI №242 и PostgreSQL №141 успешны. Миграция 028 установлена, облачный rollback пройден, helper закрыт authenticated; 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP возвращает family_goals, 18 разделов, 23 сцены, ожидающий выбор сохранён.
- [ ] Реальные игровые действия.
- [ ] Далее: полные постоянные JS-снимки и облачная нагрузка, конкурентное развитие предприятий, профессиональные сообщества, индивидуальный образ жизни NPC, комплексный игровой тест. Детские этапы пока фиксируются рассказчиком, не моделируются автономно.

## v0.35.0 — семейные расходы, распределение долей и планы заботы
- [x] household_expense фиксирует реальный расход хозяина: отдельный подтверждённый перевод либо ссылка на уже оплаченную completed услугу. Одна услуга — один расход, не дублируем списание. Категории продуктов, коммунальных услуг, жилья, мебели, заботы, учёбы, досуга.
- [x] expense_share: предложение доли, принятие/отказ, оплата/отмена, срок; только участник хозяйства, сумма активных/оплаченных долей не больше стоимости. Оплата связывает одну новую household_contribution той же суммы в одной сцене, без второго перевода. Хозяин видит итог собственных расходов, участник — свои доли. Общего банковского счёта нет, частичные оплаты пока не поддерживаются.
- [x] care_plan: отдельный план по наблюдаемому эпизоду здоровья, возможный участник поддержки, дата, явное принятие и выполнение/отмена; завершение связано с фактически выполненным activity или собственной медицинской care_record той же сцены. План не доказывает выздоровление. Независимые инициативы помощника, без решения за пациента.
- [x] Меню финансов/здоровья/имущества, уведомления и сроки перемотки, проверки средств в инициативах.
- [x] Миграция 027, регрессии JS/SQL. Существующая история не изменена.
- [x] PR #20 merged (2835944), Node CI №230 и PostgreSQL №129 успешны. Миграция 027 установлена, облачный rollback пройден, helper закрыт authenticated; 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP возвращает expense_care, 18 разделов, 23 сцены и сохранённый ожидающий выбор.
- [ ] Реальные игровые действия.
- [ ] Дальше: постоянные полные JS-снимки, измерение облачной нагрузки, совместные семейные события и воспитание, комплексная проверка игровых сценариев и iPhone. Не введены автоматические оплаты, диагнозы и восстановление здоровья.

## v0.34.0 — распределение обязанностей, карьерные переходы и последствия
- [x] household_task связывает существующее household, участника, конкретную дату family_duty и явное принятие обязанности. Один исполнитель на экземпляр расписания; отказ и отмена освобождают слот, выполнение и пропуск требуют соответствующего family_event. Общее событие и закрытие связанной задачи записываются вместе.
- [x] career_change: повышение, перевод, смена работодателя, увольнение, уход по желанию или на пенсию. Новая должность — отдельное предложение, завершение требует закрытия прежней работы и незавершённых смен, при наличии новой работы — её активации. Заработанная зарплата и история не переписываются.
- [x] consequence_response: затронутый или ответственный персонаж планирует конкретное действие по уже записанному последствию, с датой и результатом. Попытка не равна разрешению; для подтверждённого разрешения необходима отдельная запись consequence resolved. Собственные ответы видны в меню, чужие планы не раскрываются.
- [x] Календарь и ограничение перемотки по принятым обязанностям/ответам; инициативы NPC; уведомления о новых приглашениях и обязанностях; меню имущества, дел, работы и отношений.
- [x] Миграция 026, Node и SQL регрессии.
- [x] PR #19 merged (07a7b48), Node CI №227 и PostgreSQL №126 успешны. Миграция 026 установлена, облачный rollback пройден, helper закрыт authenticated; 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP возвращает duty_career, 18 разделов, 23 сцены, ожидающий выбор сохранён.
- [ ] Реальные игровые действия.
- [ ] Далее: полноценное семейное распределение расходов, более глубокие события ухода и воспитания, постоянные полные JS-снимки и измерения облачной нагрузки, комплексные игровые сценарии на iPhone. Нет автоматического исполнения обязанностей, повышения, увольнения или исправления отношений.

## v0.33.0 — семейное хозяйство, квалификация и забота о здоровье
- [x] Совместное хозяйство в подтверждённом собственном/арендованном жилье; явное приглашение, принятие/отказ, выход и исключение. Потеря доступа или новый титул недвижимости не восстанавливает старое хозяйство. Не передаёт собственность и не меняет место проживания автоматически.
- [x] Вклады в расходы: только от принятого участника в доступном хозяйстве и отдельный точный денежный перевод хозяину. Не общий счёт; совместный бюджет и распределение расходов остаются задачей.
- [x] Требования работодателя к конкретному предложению: квалификация и/или навыки. Нельзя принять предложение до подтверждённых требований; действующее трудоустройство не прекращается автоматически при утрате навыка. Работодатель не видит скрытую историю навыков кандидата.
- [x] Связь наблюдаемого эпизода здоровья с завершённой медицинской услугой; уход не означает автоматического выздоровления. Обзор здоровья и семейного хозяйства, новые действия меню, инициативы NPC на приглашение и ограничения квалификации.
- [x] Миграция 025 и JS/SQL регрессии.
- [x] PR #18 merged (446fa45), Node CI №223 и PostgreSQL №122 успешны. Миграция 025 установлена, облачный rollback пройден, внутренние helper закрыты authenticated; 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP 0.33 возвращает household_career, 18 разделов, 23 сцены и сохранённый ожидающий выбор.
- [ ] Реальные действия на iPhone.
- [ ] Далее: совместное распределение обязанностей, детальные семейные события, постоянные полные снимки JS-проекции, реальная облачная нагрузка и комплексная проверка игровых сценариев.

## v0.32.0 — учебные программы, квалификации и поставки
- [x] Фиксированные учебные программы учреждения (1–20 модулей), связь с обычным зачислением и экзаменами. Отдельный результат каждого модуля; пересдача после неудачи новым экзаменом. Нельзя завершить программу, пока не пройдены все модули; квалификация отдельным подтверждённым событием, возможен отзыв.
- [x] Коммерческий договор поставки предприятия на основе существующего economic_agreement. Срок, цена, товарные позиции, согласование, спор, отмена, исполнение. Закрытие требует точного перевода денег и передачи запасов в той же сцене; нельзя использовать операции повторно. Состояния общего договора и программы синхронизируются при изменениях.
- [x] Разделы работы/учёбы, действия, календарь и ограничение перемотки по срокам поставок. Инициативы продавца и покупателя с проверками запасов и денег; не являются исполнением автоматически.
- [x] Миграция 024, регрессии JS/SQL, старые сохранения не изменены.
- [x] PR #17 merged (f4e2471), Node CI №220 и PostgreSQL №119 успешны после исправления PL/pgSQL alias. Миграция 024 установлена, облачный rollback пройден, helper закрыт authenticated; 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP возвращает curriculum_supply, 23 сцены, ожидающий выбор сохранён.
- [ ] Игра на iPhone.
- [ ] Далее: семейное хозяйство, независимые последствия решений NPC, профессиональные требования к вакансиям, полные постоянные снимки JS, нагрузочные тесты. Программы и договоры пока не моделируют оплату по частям, автоматическую выдачу диплома или автоматические поставки.

## v0.31.0 — инкрементальная проекция и предоплата транспорта
- [x] Состояние JS replay может продолжаться от доверенной контрольной точки процесса: все map-ключи, точные денежные агрегаты, принятые события, предупреждения, история планов и ожидающий выбор. При несовпадении head/границы префикса, режима проверки либо отсутствии полной истории — полный replay.
- [x] Ограниченный процессный кэш проекции по владельцу/базе/миру/ветке/head (2 минуты, 4 записи/12 MiB). Авторизованные чтения сначала проверяют каноническую ancestry и head. Меню, контекст, обзоры, предпросмотр и preflight переиспользуют результат; исходные сцены остаются первоисточником. Регрессия 3004+ сцен и точное совпадение с полным replay. Это не постоянный снимок общей JS-проекции на диске.
- [x] Предоплата билета и полный возврат связаны с точным переводом, принятой услугой и reserved билетом. Оплаченная услуга поглощает квитанцию без повторного списания; возврат требует обратного перевода и отмены услуги, резерва и билета в той же сцене. Частичные возвраты и тарифные штрафы пока не поддерживаются.
- [x] Миграция 023 и JS/SQL регрессии; альтернативная ветка может использовать либо вернуть один билет независимо от старой линии. Существующие сохранения не изменены.
- [x] PR #16 merged (55c1203), Node CI №215 и PostgreSQL №114 успешны. Миграция 023 установлена, облачный rollback пройден, внутренний helper закрыт authenticated, 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP версии 0.31 возвращает ticket_payments, 18 разделов, 23 сцены и сохранённый ожидающий выбор.
- [ ] Реальная игра на iPhone, длительная облачная нагрузка и измерение выигрыша от кэша.
- [ ] Дальше: устойчивые полные снимки проекции, измерения облачной производительности, учебные программы, контракты предприятий и независимые последствия NPC.

## v0.30.0 — рыночные изменения, обустройство и серверные контрольные точки
- [x] Изменения цены действующего каталога с предыдущей ценой, поставщиком и причиной; ранее принятую услугу и узнанную героем цену не переписываем. История собственных наблюдений рынка и ограниченная видимость спроса/предложения, никаких случайных цен или автоматического денежного движения.
- [x] Размещение имеющихся предметов в принадлежащем или арендованном жилье, зона и описание. Потеря владения/доступа снимает подтверждение размещения; повторное получение не восстанавливает мебель автоматически. Меню имущества и работы.
- [x] NPC-поставщик получает самостоятельную инициативу по принятому/запрошенному заказу с проверкой запасов рецепта, не выбирает и не платит за клиента. Практика навыка допускает подтверждённый посещённый урок.
- [x] Миграции 021–022: атомарная валидация рынка/обустройства; постоянные серверные контрольные точки life-guard, только из канонических сцен, с привязкой к реальной ancestry, владельцу и сигнатуре функций. Первоначальная точка и через 128 сцен, до 8 записей на мир/8 MiB на точку. Закрытое RLS-хранилище; старые точки автоматически неприменимы при изменении движка. Тест 133 сцен и ответвление.
- [x] Node регрессии и SQL rollback; новый игровой контекст 0.29 подтверждён.
- [x] PR #15 merged (e4600bc), Node CI №211 и PostgreSQL №110 успешны. Миграции 021–022 установлены, облачный тест 133 сцен/ветвления пройден с rollback; хранилище закрыто authenticated, 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP возвращает market_home, 18 разделов и 23 сцены; текущий выбор сохранён.
- [ ] Дальше: полноценные снимки JS-проекции рассказчика и нагрузка облачного чтения, рыночные механизмы на основе реального спроса/склада, транспортная предоплата, учебные программы, подтверждённые автономные последствия NPC и iPhone. Контрольные точки пока ускоряют только серверную проверку life-событий, не всю проекцию.

## v0.29.0 — собственность, билеты и учебный процесс
- [x] Установленный титул недвижимости, адрес и тип, передача только после принятой сделки и отдельного точного перевода покупателя продавцу; нулевая цена для доказанной безвозмездной передачи. Сделка привязана к ревизии титула, старые предложения не оживают после перепродажи.
- [x] Состояние зон недвижимости сохраняется при смене собственника; ремонт является намерением, результат и расходы записываются в сцене. Мебель/коммунальные услуги используют общие item, service и payment_schedule, отдельное автоматическое содержание не реализовано.
- [x] Транспортный билет связан с известным рейсом, принятой услугой и резервом места; маршрут и время фиксируются, изменения объявления не переписывают билет. Оплата при выполнении услуги; отдельная предоплата/возвраты ещё предстоят.
- [x] Занятия в рамках активного зачисления, посещение/пропуск, задания с дедлайнами, сдача и оценка; уроки и задания интегрированы с календарём, перемоткой, NPC и меню.
- [x] Миграция 020 и регрессии Node/SQL. Новые записи не переписывают существующие сцены.
- [x] PR #14 merged (7d2be80), Node CI №208 и PostgreSQL №107 успешны после адаптивного распределения бюджета контекста. Миграция 020 установлена, облачный rollback пройден; helper закрыт authenticated, 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP возвращает property_systems, 18 разделов и 23 сцены; ожидающий выбор сохранён.
- [ ] Реальные игровые действия на iPhone.
- [ ] Дальше: постоянные снимки проекции и нагрузочные испытания, экономика спроса/предложения, учебные программы и развитие навыков, мебель/обустройство, отдельный билетный расчёт и независимые последствия NPC.

## v0.28.0 — социальная жизнь, здоровье, меню и ускорение памяти
- [x] Кэш подтверждённой структурированной истории по владельцу, базе, миру, ветке и точному head; TTL 2 минуты, до 4 записей и 12 MiB полезной нагрузки. Повторное чтение проверяет владельца и текущий head, после нового коммита переиспользуется только подтверждённый связанный префикс. Не хранит токены и неполные цепочки; постоянные снимки ещё предстоят.
- [x] Приглашения на встречи, свидания, совместные занятия: sent/accepted/declined/withdrawn/completed/cancelled, явно подтверждённый ответ и совпадающая встреча. Отдельные наблюдения здоровья и восстановления, без диагноза по таймеру.
- [x] Социальный обзор: собственные отношения, совместные подтверждённые эпизоды, входящие/исходящие приглашения, без скрытых чувств NPC. Инициативы NPC сначала рассматривают срочные обязанности, исключают управляемых игроком персонажей по истории выбора.
- [x] 18 разделов меню (старые ID сохранены), группы и иконки, шапка, уведомления, быстрые действия, выборочное чтение раздела. Доступ к обзору при однозначно установленном игроке даже без ожидающего выбора.
- [x] Миграция 019 и регрессии JS/SQL; тесты переиспользования тысяч сцен, изоляции кэша и приватности.
- [x] PR #13 merged (6a6ad97), Node CI №202 и PostgreSQL №101 успешны. Миграция 019 установлена, облачный rollback пройден, helper закрыт authenticated, 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP действующего мира возвращает 18 разделов, dashboard и social_dashboard, 23 сцены и сохранённый ожидающий выбор.
- [ ] Реальные клики на iPhone и измерение производительности в большой облачной истории.
- [ ] Дальше: постоянные снимки проекции и измерение облачной производительности; сделки с недвижимостью, билеты, уроки, динамические цены и глубокие независимые последствия NPC. Реальные игровые сценарии.

## v0.27.0 — жильё, бюджет, бронирования, образование и репутация
- [x] Аренда с привязкой к существующему договору и графику платежей; состояние отдельных зон жилья и действия по ремонту. Покупка/продажа недвижимого имущества пока остаётся отдельной задачей.
- [x] Месячные бюджеты и цели накоплений с проекцией фактических денежных операций по игровому месяцу. Сверка остатка не считается доходом. Нет искусственного резервирования или автоматического списания.
- [x] Ресурсы бронирования с фиксированными интервалами, вместимостью и связью с принятой услугой; защита от переполнения и повторного использования заказа. Транспорт/гостиницы используют общий механизм услуг; отдельные наблюдаемые предложения свободных мест пока не реализованы.
- [x] Образовательное зачисление, испытания и результат, практика навыка с доказанным источником (смена/экзамен), известные герою мнения в социальных группах. Нет автоматического повышения уровня.
- [x] Календарь и перемотка учитывают испытания и бронирования; меню предоставляет новые намерения, а не автоматически выполненные действия.
- [x] Оптимизация проекции: линейное накопление истории одного плана без копирования массивов, индексы для жилья и бронирований, месячные агрегаты денежного потока. Регрессия на 5001 событии; постоянные снимки и нагрузочные испытания облачного чтения ещё предстоят.
- [x] Миграция 018 расширяет существующую транзакционную проверку событий. Добавлены Node и SQL rollback-тесты.
- [x] PR #12 merged (4d83412), Node CI №199 и PostgreSQL №98 успешны после уменьшения контекста. Миграция 018 установлена; облачный rollback пройден, helper закрыт authenticated, 2 мира/23 сцены сохранены.
- [x] Авторизованный MCP возвращает home_systems, 23 сцены и сохранённый ожидающий выбор.
- [ ] Реальное применение кнопок на iPhone.
- [ ] Следом: право собственности и сделки с недвижимостью, наблюдаемые предложения и билеты, конкретные уроки и учебные программы, устойчивые снимки длинных историй и ревизии.
 
## v0.26.0 — смены, зарплаты, ресурсы услуг и транспорт
- [x] Смены привязаны к действующему трудовому договору: расписание, начало, отработанное время, завершение/отмена/пропуск; неизменяемые условия после начала. Оплата отдельной квитанцией и точным переводом, один раз за смену. Почасовой расчёт только в точных целых единицах реестра; периодические зарплаты остаются отдельными payment_schedule.
- [x] Рецепт услуги закрепляется при принятии заказа. Для завершения услуги с рецептом требуется отдельная соответствующая операция расхода склада, а для платной — отдельный перевод. Смена активного рецепта не меняет ранее принятый заказ.
- [x] Известные герою транспортные расписания, цена, длительность, состояние и проверка прошедшего времени; это не автоматическая покупка билета. Рабочие смены участвуют в календаре, перемотке, кандидатах NPC, контекстных кнопках и меню.
- [x] Миграция 016 расширяет атомарную серверную проверку. Миграция 017 восстанавливает структурированные приоритеты и журнал их изменений при remap веток импортируемого мира. Незнакомые/невалидные ссылки не переназначаются произвольно.
- [x] Добавлены JS и SQL rollback тесты.
- [x] PR #11 merged (75d3af5), Node CI №194 и PostgreSQL №93 успешны. Миграции 016–017 установлены; облачные rollback-тесты смен, склада и импорта пройдены. Внутренние helpers не открыты authenticated, 2 мира/23 сцены сохранены.
- [x] Опубликованный авторизованный контекст действующего мира возвращает work_systems, 12 разделов меню и 23 сцены; ожидающий выбор сохранён.
- [ ] Реальное применение кнопок на iPhone и литературный игровой процесс.
- [ ] Дальше: бронирование транспорта и ресурсы вместимости, договоры аренды и личный бюджет, интеграция событий работы с навыками и потребностями, оптимизация больших историй. Отдельная проверка ревизии новых life-событий.

## v0.25.0 — путешествия, заведения, профессии и инициативы NPC
- [x] Маршрут с последовательными остановками и транспортом, состояния планирования/поездки/паузы/прибытия/отмены; новая точка требует наблюдаемого местоположения в сцене. Одновременно один активный маршрут на героя, нельзя переписать начатый маршрут.
- [x] Услуги заведений с ценой, длительностью и категорией; отдельная запись узнанного героем предложения (старая цена не меняется из-за скрытой новости). Заказ и принятие, выполнение и отмена; платное выполнение требует отдельного точного перевода денег в той же сцене, без повторного использования.
- [x] Контекстные действия по текущему месту и известным услугам, продолжение поездок и принятых заказов, работа, собственные предприятия; состояние финансов показывается отдельно от доступности услуги.
- [x] NPC: ограниченный детерминированный список инициатив из собственных целей, обязанностей и распорядка, с ресурсными препятствиями и ротацией героев. agency/events меняют бюджет. Кандидаты доступны рассказчику, но не выполняются автоматически. Не делать выбор за героя.
- [x] Перемотка требует предварительного рассмотрения активной поездки и принятой услуги. Добавлена миграция 015 для атомарной проверки новых событий, тесты JS и SQL.
- [x] PR #10 merged (5c4eb69), Node CI №191 и PostgreSQL №90 успешны. Миграция 015 установлена; облачный rollback пройден, helper приватен, 2 мира/23 сцены не изменились. Авторизованный контекст действующего мира возвращает travel и npc_initiatives; текущий выбор сохранён. Прямой RPC ревизии вызывает nw_commit_scene; отдельная проверка новых life-событий через ревизию ещё нужна.
- [ ] Реальные действия и отрисовка кнопок на iPhone.
- [ ] Следом: полноценные смены работы и оплата, ресурсы обслуживания, расписания транспорта, углубление независимых событий мира, долговременная производительность, перенос приоритетов после импорта. Не обещать фоновую симуляцию.

## v0.24.0 — игровое время, календарь и социальное восприятие
- [x] Прогноз потребностей по точному непрерывному игровому времени; отдельно от доказанного состояния. Неизвестные даты, флешбэки, неполная история отключают прогноз. Временные интервалы — настройки игровой модели, не физиологические нормативы.
- [x] plan_game_time и time_advance в prepare_story_turn: ограничение шагов 2/8/24/72 часа по темпу, остановки у подтверждённых встреч, своих сроков и оценочно критических потребностей. Никаких автоматических действий. При ожидающем выборе перемотка блокируется.
- [x] Личный календарь из существующих целей, обязательств, повторяющихся занятий и встреч, точные интервалы, ночные занятия, пересечения. Подтверждённые встречи входят в кандидаты сцены.
- [x] Именованные комплекты одежды, проверка наличия перед применением, отдельная запись реального переодевания. Впечатления конкретных NPC с доказанной причиной и фильтром доступного герою знания; без автоматической симпатии.
- [x] Миграция 014 расширяет приватную проверку событий жизни. JS и SQL rollback тесты добавлены. Старые сцены не мигрируют.
- [x] Контекстные действия из известных герою мест, собственных занятий, навыков и недавних взаимодействий; напоминания о подтверждённых встречах. get_world_context возвращает готовый обзор меню для героя ожидающего выбора, даже при кэшированном tools/list.
- [x] PR #9 merged (ca5a14f), Node CI №188 и PostgreSQL №87 успешны. Миграция 014 установлена; облачный rollback прошёл, приватный helper не открыт authenticated; 2 мира/23 сцены сохранены. Авторизованный контекст действующего мира возвращает 12 разделов меню, обзор героя, календарь и контекстные возможности, текущий выбор сохранён.
- [ ] Проверить реальное отображение и применение кнопок на iPhone.
- [ ] Дальше: управляемые планы путешествий, более детальный выбор занятий по ресурсам, работа с расписанием NPC, масштабирование долгих историй, перенос приоритетов после импорта. Проверить реальные клики iPhone.
 
## v0.23.0 — повседневная жизнь и управление персонажем
- [x] Ветка feature/player-life-menu: наблюдаемые потребности (голод, жажда, усталость, гигиена, комфорт, напряжение), неизвестное состояние не становится числом. Быстрые действия сортируются по срочности, но являются намерениями, не автоматическими результатами.
- [x] Гардероб из реально принадлежащих предметов, типизированные слоты, эффективный надетый комплект. Утрата владения снимает вещь; возвращение не надевает её автоматически.
- [x] Письма с этапами draft/sent/delivered/read/failed, неизменяемым отправленным содержанием, независимым знанием отправителя. Непрочитанное содержание скрыто в игровом представлении.
- [x] Личные задачи через существующий plan lifecycle, выбор устойчивого ID и проверка собственного задания; быстрые действия и распорядок в меню.
- [x] Миграция 013: проверка событий жизни и владения в атомарном scene commit, включая старые ветки; тесты JS и SQL rollback добавлены.
- [x] PR #8 merged (21e94f9), Node CI №179 и PostgreSQL №78 успешны. Миграция 013 установлена, облачный rollback прошёл, проверены закрытые helpers и неизменные 2 мира/23 сцены. Публичное отображение на iPhone требует проверки.
- [ ] Проверить реальные кнопки меню на iPhone. Дальше: связать потребности с прошедшим игровым временем, подбор комплекта, репутация и социальное восприятие, календарь встреч и напоминаний. Не выполнять действия игрока за него.

## Новый этап — v0.22.0 интерактивное игровое меню (PR #6)
- [x] Первая версия меню (12 разделов, typed directives, инструкции рассказчика): Node CI №165 и SQL CI №64 зелёные на `6ac304e`.
- [x] Следующий пакет: MCP get_game_menu, save_game_menu_preferences, validate_game_menu_action. Выбор героя точным именем, доказанные поля внешности/состояния, подтверждённые вещи, деньги, свои задачи, навыки и знакомства. Не выдавать неизвестные данные за ноль.
- [x] Миграция 012: атомарное сохранение настроек и приоритетов под блокировкой мира, проверка владельца, ветки, head и версии правил, аудит редактирования, отсутствие нового события при одинаковых настройках. Отдельные действия не подменяют реальные игровые результаты.
- [x] Приоритеты влияют на порядок подходящих кандидатов в подготовке следующего эпизода, не вытесняя срочные события внутри категории и не выполняя их автоматически.
- [x] Тесты меню, чужого инвентаря, устаревших кнопок, приоритетов, SQL-транзакции/аудита и незакрытого выбора. Модуль меню включён в PWA shell.
- [x] PR #6 объединён в main (`288d3d9`), Node CI №175 и SQL CI №74 зелёные. Миграция 012 установлена в NEXT; проверены grants, rollback тест новой функции на облачной БД и неизменные 2 мира/23 сцены при установке. Публичный release.json 0.22.0 подтверждён. Реальный авторизованный get_world_context действующего мира вернул game_menu (12 разделов, текущий ожидающий выбор сохранён).
- [x] Совместимость со старым кэшированным tools/list: новый строго закреплённый запрос меню в существующем add_world_directive вызывает тот же атомарный RPC; ветка, head, версия и владелец проверяются. Сырые технические директивы не попадают в общий контекст.
- [ ] Проверка совместимости на опубликованном MCP и реальный пользовательский интерфейс/клики на iPhone.
- [ ] Следующий этап: отдельные типизированные задачи и гардероб/экипировка с состояниями, полноценные потребности и контекстные возможности, календарь/переписка, восстановление приоритетов после remap ID архивов. Не добавлять выдуманные показатели.

## Текущее состояние — v0.21.0 кандидат первой игровой версии
- [x] v0.20.0 опубликована; производство и выбор игрока реализованы в PR #3.
- [ ] Итоговый CI и миграция 011; публикация v0.21.0.
- [ ] Подключить именно NEXT MCP к ChatGPT, проверить чтение выбранного мира, реальное решение игрока, сохранение и iPhone. Не откладывать игру ради дополнительных механик.
- [ ] После начала истории: улучшения совместимо с накопленным каноном, отдельная SQL проверка direct revision, большие истории.

## История v0.20.0
- [x] Предыдущий пакет коммерции и объединённого контекста: Node #132, PostgreSQL #31 зелёные.
- [x] Периодические платежи: календарные даты, отдельные paid/waived, уникальный точный перевод, тесты shape/transition и реальной транзакции с rollback. Node #134 зелёный; итоговый SQL CI ожидается.
- [x] 010 установлена, PR #2 merged, публичный deployment marker 0.20.0 подтверждён. Реальный облачный rollback прошёл; существующий мир не изменился.
- [ ] PR #3: предприятия, запасы, производственные заказы; 011 ещё не применена, CI ожидается.
- [ ] Реальное испытание ChatGPT→MCP→Supabase→Safari. Следующее направление: производственные цепочки и развитие предприятий, масштабирование длинных историй.

## История v0.19.0
- [x] CI №117 и PostgreSQL №16 зелёные на `4e77dc9`: все девять миграций, жизненные переходы, семейное расписание, память, архивный round trip.
- [x] 24.11.2026: в Supabase NEXT установлены 007, 008, 009; проверены private helper/anon grants и pure rollback tests. До и после: 1 мир, 0 сцен; никаких пользовательских сцен не создано/не удалено. Старые `lw_*` и глобальный Auth не менялись. Исторические строки ниже о неустановленных миграциях относятся к прежним версиям.
- [ ] Проверить публикацию релиза v0.19.0 и реальный OAuth → MCP → сохранение → Safari. Проверки CI не заменяют литературное испытание.
- [ ] Дальше: собственные инициативы NPC с учётом ресурсов, расписаний и последствий, адресная память и более экономное чтение длинных веток; архивирование производных заметок; полная parity проверки старых повреждённых записей.

## Готово и подтверждено
- [x] Cloudflare Pages: https://living-world-next.pages.dev/; мобильный веб-интерфейс и PWA для чтения с iPhone. Никакого Windows-приложения. Локальные Windows-команды нужны лишь для редких проверок.
- [x] Supabase `bcwzlsljcxubqtvzsucz`: миграции 001–009, таблицы `nw_*` с owner-only RLS; старые `lw_*` не изменены этими миграциями. Мир можно создать из одного предложения, не заполняя анкеты.
- [x] Директивы на естественном языке, направленные отношения, независимые запреты на примирение и уважение. История не переписывается при поздней правке правил.
- [x] Сцены с проверкой дословных событий, версиями правил и идемпотентным `request_id`; альтернативные ветки и атомарное «На это», квитанции после потери ответа.
- [x] Долговременная причинная память `nw_active_memory_page`, полнотекстовый буквальный поиск по действующей цепочке, чтение источников и истории персонажей; пометка альтернатив, которые больше не являются текущим каноном.
- [x] Планы NPC с подтверждённым жизненным циклом; не выполняются сами, когда ChatGPT молчит. Не создаём мотиваций и примирений из воздуха.
- [x] Экспорт полной резервной копии с SHA-256. **v0.8:** проверка графа (циклы, ветки, ревизии, аудиты) и импорт до 5000 сцен/30 МБ одной транзакцией в НОВЫЙ мир с ремапом ID. Реальный SQL-импорт проверен с `ROLLBACK`, миграция 006 установлена. `nw_restore_archive` доступен authenticated, запрещён anon.
- [x] **v0.8.1:** iPhone reader — страницы по 50 более ранних сцен без прежнего лимита чтения 2000, проверка неизменного head, регулируемые шрифт и межстрочный интервал в локальных настройках.
- [x] **v0.9:** MCP `get_actor_memory` плюс UI: рядом с размеченными событиями ищутся дословные упоминания персонажа во всей действующей ветке, строго помеченные как **неподтверждённые интерпретации**. Открытие полного первоисточника в одно нажатие.
- [x] **v0.9.1:** мотивы и конфликты из реальной памяти (`storyDrivers`) доходят до рассказчика и экрана режиссёра; намерения NPC, обещания и авторские запреты не становятся выдуманными свершениями.
- [x] Публичный `/health` — `running:true`, `oauth_metadata_ready:true`; версия веб-пакета v0.9.1 проверена на Cloudflare. CI на v0.9.1: **106/106** тестов, синтаксис и контракты; новый CI смотреть на последнем коммите.

## Реализовано, но ещё НЕ подтверждено настоящим использованием
- [ ] **ChatGPT OAuth end-to-end не завершён:** Supabase зарегистрировал отдельного public-клиента NEXT, несколько авторизаций одобрены, но обмен на действительный токен и вызов `list_worlds` из ChatGPT не подтверждены. `oauth_e2e_verified:false` остаётся корректным.
- [ ] Общий Supabase OAuth `Site URL` в предыдущей проверке указывал на старый `living-world-a3c.pages.dev`; тот сайт выдаёт устаревший consent, несмотря на GitHub CI другого Pages-проекта. На NEXT есть единый экран согласия с отдельной проверкой Bridge/NEXT. **Менять глобальный Site URL без проверки старых ссылок восстановления паролей нельзя**. До получения доступа пользователя к панели Auth не считать исправленным.
- [ ] Реальная запись сцены через MCP → отображение на iPhone и повтор квитанции при настоящем разрыве связи.
- [ ] Полное восстановление настоящего пользовательского архива в Safari и тесты двух независимых реальных OAuth-сессий/RLS; автоматические проверки и `ROLLBACK` SQL не заменяют этот опыт.

## В разработке и запланировано
- [ ] Восстановление архивов существенно больше 5000 сцен/30 МБ через безопасную пакетную загрузку: стадиирование, контроль целостности каждого пакета, атомарный финал, очистка незавершённых импортов.
- [ ] Автоматическое извлечение предложений о событиях из сыгранных неразмеченных сцен с дословными цитатами и подтверждением контекста. Сегодня есть буквальный поиск, **не** недостоверный «автопарсер фактов».
- [ ] Игровое время/расписания/обязательства независимых персонажей: учитывать доступность, маршруты и последствия, не создавать несыгранные события во время отсутствия пользователя.
- [ ] Предметы и экономика с транзакционной проверкой владения, неизвестных остатков, источников и конфликтов.
- [ ] Масштабные литературные испытания на реальных длинных историях, не подменять живое повествование шаблонами «все примирились» или «можно я...?».
- [ ] Более экономная память на десятки тысяч сцен: доказательные checkpoints и релевантный поиск по точному тексту без загрузки всей цепочки.

## Известные риски и ограничения
- OAuth Server и его Site URL общие для нового и старого миров, но приложение, клиент и данные раздельны. Изменение Supabase Auth может повлиять на старые email/password reset ссылки.
- SHA-256 защищает от случайного повреждения резервного файла, **не удостоверяет автора**. Восстановление делает новые ID и не перезаписывает существующие миры.
- Литературные подсказки и текстовые совпадения не подтверждают фактов. Только процитированная сцена и валидированное событие могут установить достоверное последствие.
- CI/syntax/SQL transaction `ROLLBACK` не доказывают, что интерфейс идеально работает на реальном iPhone.

## Следующий большой этап
1. Добить реальный OAuth NEXT с сохранением совместимости старого Bridge; без глобальных изменений Auth во время отсутствия владельца.
2. Реально испытать новый архивный импорт и сохранение через MCP; исправить все обнаруженные проблемы, не затрагивая реальный мир.
3. Постраничный импорт десятков тысяч сцен + доказательный индекс сырого текста для памяти NPC и времени.
4. Игровая экономика, личные обязательства, долгосрочные привычки NPC и последствия их решений.

- [x] **v0.9.3:** безопасная синхронизация iPhone: при возвращении в приложение и при редком опросе в видимом окне проверяются метаданные мира; при новых сценах, переключении ветки и изменении правил появляется баннер, но экран чтения не сбрасывается автоматически. Ручная кнопка обновления с подтверждением при незавершённой правке. Текст историй при фоновой проверке не скачивается.

- [x] **v0.9.4:** контекст рассказчика использует ограниченную доказательную выборку вместо безграничного JSON всей памяти; по группам остаются счётчики пропущенных записей и ссылки на сцены, длинные литературные сцены передаются с явной пометкой сокращения. Полная память продолжает храниться в Supabase и доступна через MCP.

- [x] **v0.10.0:** игровое время и расписание обязательств только из подтверждённых дат сцен и событий. Новый MCP `get_world_agenda`, вкладка «Время» в iPhone, проверка потенциального возврата времени назад, сроки героев и NPC как доказательные намерения (не автоматическое исполнение), контекст рассказчика учитывает последнее записанное время, но не запускает фоновую симуляцию. Полный проход памяти загружается по явному запросу; неполнота обозначается.

- [x] **v0.10.1:** стабильный экспорт больших архивов: сортировка по `(created_at, id)`, обнаружение повторов между страницами, дополнительная проверка предельной страницы (ровно 50 000 строк допустимо, 50 001 — экспорт отменён). Тестируемый постраничный загрузчик с разрешёнными таблицами и проверкой границ; исходная история не меняется.

- [x] **v0.10.2:** MCP `get_world_context` больше не отдаёт неограниченные 50 000 записей фактов и до 600 КБ последних сцен: проекция и тела сцен ограничены, сохранены счётчики пропусков, точные источники и подсказки инструментов для полного чтения. Это устранение риска переполнить контекст ChatGPT без потери данных в базе.

## v0.11.0 — причинное имущество и деньги
- [x] Реализован единый перевод денег между двумя персонажами (обе стороны либо применяются, либо отклоняются в проекции), проверка точных целых сумм/переполнения. Неизвестный баланс остаётся неизвестным.
- [x] Уникальные вещи с custody_version=1, переходами владения, потерей, восстановлением и уничтожением; старые записи сохраняются как неустановленное владение. MCP get_world_economy, вкладка «Имущество» с поиском и первоисточниками, руководство рассказчика.
- [x] MCP save_scene проверяет новые экономические события по полной структурированной памяти, SQL expected_head защищает от конкурентного сохранения. Не утверждать, что это SQL-инвариант: прямой RPC, архивный импорт и revise_scene пока не имеют эквивалентной транзакционной проверки экономики; следующий этап — серверное ограничение и совместимость старых данных.
- [ ] Проверить CI и пользовательские сценарии переводов/предметов на настоящем устройстве. OAuth E2E остаётся отдельной незавершённой задачей.

- [x] v0.11.1: sighting ≠ custody, `take` explicitly represents a forced taking from a named holder (no artificial consent requirement). Prepared migration 007 with atomic guard called by nw_commit_scene (and thereby nw_revise_scene) inside the existing expected-head lock. Helper functions not exposed to clients. Added rollback SQL test and static contract tests.
- [ ] Migration 007 not applied to production, SQL integration test against a separate DB and branch-fork/rollback race tests pending. Archive import intentionally preserves prior history; it does not run the new append guard. JS replay and SQL fold need parity verification for malformed historical events.

## v0.12.0 — долговременное состояние персонажей
- [x] Каждое поле характера/места/травмы/привычек/доступности имеет независимую последнюю запись и доказательство, новые события не заменяют всю карточку. Явное неизвестное состояние не путается с отсутствием записей; разные имена не объединяются автоматически.
- [x] MCP get_character_state, экран персонажей с источниками по каждому полю и полным чтением действующей ветки, контекст рассказчика сохраняет источники и ограничивает длинный список планов.
- [ ] Смысловое извлечение из уже сыгранных неразмеченных сцен, миграция SQL-валидации новых полей и реальный OAuth/iPhone E2E остаются впереди. Миграция 007 экономики не применена в production.

- [x] v0.12.1: MCP get_scene_context — фокусированная память для конкретного эпизода (до восьми точных имён и четырёх поисковых фраз). Из общей проекции выбираются только связанные записи; цитаты остаются отдельными неподтверждёнными текстовыми совпадениями. Полный источник доступен по ID, чужие знания не становятся общими, проверяется неизменность вершины ветки. Контекст ограничен по размеру, не подменяет всё повествование.

## v0.13.0 — места, распорядок и первоисточники
- [x] world events v1 хранят полное состояние места (доступ/закрытие/разрушение) и расписание NPC по дням недели и игровому времени, включая переход через полночь. Нет ручной карты и автоматического появления NPC. Новый MCP get_living_world и вкладка «Мир»: состояние мест, распорядок, последние известные локации и сыгранные события вне кадра с первоисточниками.
- [x] get_annotation_passages и просмотр фрагментов старой сцены в UI: точный текст, смещения, уже существующие event IDs, страницы и защита от чтения альтернатив как канона. Это подготовка к извлечению, не смысловой автопарсер и не запись задним числом.
- [ ] Автоматическое смысловое извлечение с безопасной отдельной памятью, большая пакетная загрузка архивов, SQL-валидация новых полей и ручное испытание остаются впереди. SQL migration 007 не применена. OAuth E2E не подтверждён.

## v0.14.0 — большие архивы (код, SQL ещё не установлен)
- [x] Детерминированные пакеты по байтам/строкам, SHA-256 каждого пакета, приватное стадиирование по owner+job, повторная загрузка только недостающих пакетов, квитанция финала, отмена незавершённого импорта. UI iPhone: прогресс и повтор тем же файлом. Малый импорт остаётся прежним.
- [x] Миграция 008: в финальном RPC проверяются все ссылки и достижимость сцен от корней, затем создаётся только новый мир с remapped IDs и всеми ветками/правилами/ревизиями. Операция одной транзакцией, staging очищается после результата. Предел кода 50 000 записей на раздел, 100 000 суммарно, 100 МБ пакетов.
- [ ] **008 не применена, реальная SQL-проверка, RLS, таймауты/производительность и Safari pending.** Указанные пределы — ограничения формата/кода, не доказанная производительность. Миграция 007 также не применена. OAuth E2E остаётся отдельно.

- [x] Пакетный импорт: глубины DAG вычисляются в браузере за один проход без рекурсии по стеку; SQL независимо проверяет нулевую глубину корней и depth(child)=depth(parent)+1 одним join. Цикл/сирота невозможны при выполнении инварианта. 50 000 сцен проверяются алгоритмическим тестом, не считать это нагрузочным испытанием Supabase.

## v0.15.0 — общество, личные знания и извлечение памяти
- [x] Social world v1: группы, независимое членство, открытые/приостановленные/завершённые сюжетные линии с источником; отдельное членство не доказывает лояльность. Перенос ID членства на другого героя/группу отвергается при replay. MCP get_social_world и вкладка «Общество».
- [x] Knowledge v1: стабильная тема на конкретного обладателя, статусы knows/believes/suspects/misinformed/forgotten/unknown, канал и информант, без автоматического распространения. MCP get_character_knowledge, фокусированная память, UI. Старые знания читаются с отдельной меткой.
- [x] Narrator-assisted semantic notes: save_memory_notes/get_memory_notes, точная цитата, отдельное хранилище, owner+head+ancestry и идемпотентный ключ. Не смешиваются с каноническим replay, не меняют старые сцены. UI читает заметки. Миграция 009 ещё не установлена; это извлечение рассказчиком по запросу/в ходе игры, не фоновый LLM и не автоматическое доказательство. Производные заметки пока не экспортируются, могут быть восстановлены из исходных сцен.
- [ ] SQL 007–009, настоящие игровые тесты, OAuth E2E и производительность остаются непроверенными. SQL-проверка новых социальных полей не добавлена; исторические переходы пока проверяет JS.

- [x] v0.15.1: независимые открытые/отложенные линии включены в подсказки рассказчику и режиссёрский экран; план NPC поддерживает явное изменение цели, срока, следующего шага и препятствия с источником каждого поля. Убрана утечка старого срока при явном сбросе. Проверка одинаковых концовок, дополнительные литературные инструкции без автоматического переписывания. RPC заметок проверяет автоcохранение также на SQL-уровне; интеграционные mock-тесты проверяют отказ при неканонической сцене и неверной цитате. SQL 009 по-прежнему не применена.

## v0.16.0 — долговременные отношения, встречи, привычки и занятия
- [x] Независимые направленные поля отношения: доверие, уважение, привязанность, страх, обида, сотрудничество, дистанция. Изменение одного поля не стирает другое, старые stance сохраняются. История принятых событий по активной ветке, новые world interaction episodes не меняют эмоции автоматически. JS проверяет явные конфликты с запретами, смысл цитаты проверяет рассказчик.
- [x] Независимые именованные привычки и совместные занятия, статусы планирования/исполнения/отмены и отдельные источники, защита от переиспользования завершённой активности. MCP get_relationship_history/get_character_activities; iPhone — «Персонажи», история по одному/двум именам; контекст и режиссёр используют записанные мотивы. Существующие типы событий, новых таблиц нет.
- [ ] SQL-валидация новых полей, реальная проверка рассказчиком и на iPhone, миграции 007–009, OAuth E2E. Не заявлять автономную симуляцию или доказательство истинности семантического события по одной цитате.

- [x] v0.16.1: долговременные последствия конфликтов, взыскания, ограничения и ущерб с отдельным ID, участником, причиной, статусом, результатом и источником; оспаривание не считается доказательством вины. MCP get_world_consequences, режиссёр и экран персонажей. MCP save_scene теперь проверяет переходы планов, социальных записей, занятий и последствий по текущей полной структурированной истории ДО записи, вместе с экономикой. Защита от неверсированного перезаписывания ключей новых записей. Прямые SQL и revise_scene ещё требуют общей проверки переходов; 007–009 не применены. Реальное качество повествования не проверено.

## v0.17.0 — развитие NPC, индивидуальность, слухи и причинность
- [x] Независимые поля манеры речи, регистра, темперамента, ценностей, юмора и реакции на трудности, с отдельным источником на поле.
- [x] Навыки и обучение, личные проекты со стадиями, препятствиями и итогами; завершённый проект не возобновляется под прежним ID. Явная передача слуха от одного героя к другому, цепочки по topic_id и предыдущему эпизоду, без автоматической веры/знания. Причинные связи между уже существующими world keys: established/claimed/disputed, установленные связи без циклов. MCP get_character_growth, вкладка «Развитие», фокусированный контекст, preflight при save_scene. Новых SQL таблиц нет. Мотивы в storyDrivers выбираются по категориям, чтобы многочисленные планы не вытесняли все конфликты и последствия.
- [ ] Проверка смысла событий рассказчиком, прямой SQL и альтернативные ветки ещё требуют эквивалентной проверки переходов. Миграции 007–009 не установлены; OAuth E2E, Safari и литературный результат не проверены. Это событийная память, не фоновая симуляция.

- [x] v0.17.1: MCP и браузер проверяют изменяемые состояния альтернативного продолжения относительно предков исходной сцены, сохранённого начала и нового окончания. Не подмешивают последующие события текущей ветки. Проверка целостности предков, отказ при неполной памяти; повтор существующей квитанции идёт в SQL для сравнения payload. Браузерный save_scene выполняет аналогичный предварительный контроль, при восстановлении ответа сравнивает сохранённый текст/родителя/события/время. Прямой вызов SQL всё ещё не покрыт новыми переходами, 007–009 не применены. Удержание старых событий по точной цитате остаётся существующим форматом: если одна фраза повторяется, смысловое различие должен проверять рассказчик. Ручные проверки не выполнялись.

- [x] v0.17.2: выборка памяти распределяет ограниченный контекст по категориям круговым обходом, заранее резервирует счётчики пропущенных записей; сохраняет полный список участников до 12, поля состояния и ссылки. Повторные записи в браузере сравнивают JSON семантически независимо от порядка ключей PostgreSQL JSONB, сохраняя порядок массивов и прежние ID запросов. Ручное испытание не проводилось; SQL 007–009 не применены. Выборка не гарантирует включение очень большой отдельной записи; полные данные остаются через MCP.

## v0.18.0 — объединённый цикл живого мира
- [x] Социальные связи (семья, дружба, работа, наставничество и др.) отдельно от чувств; учреждения на основе уже записанной группы; конкурирующие претензии на ресурсы; запланированные и произошедшие изменения мира. dynamics_version=1, стабильные ключи, состояния и источники, ограничения переходов. Не возникает автоматических денежных/имущественных изменений или знаний.
- [x] prepare_story_turn — единый читающий контекст для следующей сцены и переходов времени: планы, обязательства, распорядок (включая окна, целиком прошедшие между сценами), сюжетные линии, совместная деятельность, последствия, проекты, конкуренция, учреждения и изменения. По категориям, с фокусом на участниках/месте, источниками, признаками срока/доступа, pinned head и правилами. Без фоновых изменений. Интеграция в get_world_context, инструкции рассказчику, экран «Режиссёр», get_world_dynamics, фокусированный контекст, проверку новых и альтернативных сцен. Защита от смешанных версий и перезаписи зарезервированных ключей.
- [ ] Реальный сквозной цикл ChatGPT→MCP→Supabase→iPhone, качество текста и большие истории не проверены. SQL 007–009 не установлены; полная SQL-проверка переходов всё ещё нужна. Предложения следующего эпизода не являются автоматической симуляцией, а создают условия для неё во время игры.

- [x] v0.18.1: исправлен синтаксис режиссёра и чтение parent_scene_id при ревизии, строгая проверка постраничной цепочки MCP/браузера, review_scene_draft без записи, приоритет сроков/фокуса, даты 0001–0099. SQL и реальные испытания пока отдельно.

- [x] Пакет развития отношений: отдельные типы личных эпизодов (свидание, романтическое событие, факт близости, расставание), два участника, история с доказательствами и ограниченная выборка недавних взаимодействий по фокусу в prepare_story_turn. События не меняют чувства, согласие, состояние пары или здоровье автоматически. Русские названия в истории iPhone; отдельные тесты. CI и реальные истории ожидают проверки. SQL и production не изменены.

- Подготовка эпизода теперь считает все пропущенные записи фокуса за один проход, в обратном каноническом порядке. Предпросмотр сцены также показывает принятые взаимодействия без world key; ранее они попадали в историю, но отсутствовали в preview. Добавлены регрессионные тесты.

- [x] Расширение личной жизни: независимые направленные attraction, jealousy, commitment; отдельные связи marriage, parenthood, cohabitation. Подготовка сцены учитывает активные и отчуждённые семейные связи участников, не изменяя их автоматически. Беременность пока только явно записанное condition, отдельного репродуктивного движка нет. CI и SQL-проверка не подтверждены.

- [x] Отдельные поля pregnancy, family_goal, residence с источниками; обычная смена здоровья не стирает беременность. Личные связи NPC включены в общие сюжетные мотивы даже без фокуса на паре. Расширен лимит полей отношений в контексте до 12. Нет автоматического медицинского моделирования. Добавлен регрессионный тест.

- [x] Семейные события family_event: рождение, уход, образование, дни рождения, бытовые дела. Игровой срок выводит незавершённое событие в prepare_story_turn, но не меняет канон; завершение требует результата и цитаты. Доступно через dynamicsView. Тест добавлен, выполнение не подтверждено.

- [x] CI #85 прошёл после восстановления явного parent_scene_id в трёх старых mock-сценах. Все семь первоначальных тестов отношений прошли в #84, общая проверка #85 зелёная.
- [x] Календарный возраст из подтверждённого birth_date; изменение возраста при переходе времени и пересечённые дни рождения без записи выдуманных праздников. MCP карточка, режиссёр, iPhone. 29 февраля в невисокосный год: 1 марта. Отдельная повторяемая family_duty с ограниченным периодом, датой начала/конца, подсчётом наступивших календарных дат за O(1), без исполнения по таймеру. Два новых теста; новая CI ещё не подтверждена. Это не автоматическая симуляция взросления характера/здоровья.

- [x] Интеграция рассказчика: MCP initialize и get_world_context возвращают единый порядок чтения, подготовки, извлечения значимых событий, сохранения и восстановления квитанции. Уточнены tool descriptions. Фокусированный get_scene_context также возвращает вычисляемый возраст точных участников, не только карточка героя. Это инструкция для модели, а не гарантия исполнения или самостоятельный LLM; требуется реальный E2E. Добавлен тест фокуса.

- [x] CI #89 (интеграция narrator workflow) зелёная. Следующий пакет: prepare_story_turn возвращает actor_context до 12 участников (фокус первым, затем участники кандидатов); индивидуальные поля, планы, отдельные знания, направленные связи, недавние offscreen с источниками, счётчики пропусков. Мотивы приоритизируются по фокусу внутри категорий, сохраняя независимые линии. UI режиссёра отображает контекст. Добавлен тест независимости и лимитов. Последний CI ожидается; реальная игра не проверена.

- [x] Дополнительный контекст участников ограничен 18 000 символами JSON с круговым распределением по участникам и категориям; сохранены точные счётчики пропусков и число участников вне выборки. Включены семейное состояние, особенности речи и реакции. Регрессионный тест бюджета добавлен.

- [x] CI #93 зелёная. Проверка live-каталога БД: nw_active_memory_page реально содержит parent_scene_id и проверяет expected_head; RPC миграций 007–009 отсутствуют. Production не менялась.
- [x] Пакет интеграции: get_memory_review_queue с pinned head, ограниченными страницами и проверкой соседних предков; статус разметки не выдаётся за полноту памяти. review_scene_draft возвращает диагностическую выборку фрагментов без локальной цитаты. get_world_context повторно сверяет ветку, head, версию правил и автосохранение. life_transition — личное образование, работа, переезд, пенсия, здоровье с жизненным циклом, сроком, исходом; отдельные поля life_stage, education, career_goal, без стереотипов по возрасту. MCP, режиссёр, тесты. Семантическое извлечение выполняет рассказчик, не фоновый процесс; новая CI ожидается. SQL E2E остаётся блокером.

- [x] CI #100 зелёная, интеграционный пакет памяти/жизненных переходов прошёл Node checks. Дополнена ещё не установленная миграция 007: SQL-валидация формы новых character state, relationship patch, interactions и world dynamics (включая семейный календарь), зарезервированные ключи, смешанные версии и проверки явных запретов по полям. Внутренние helper RPC отозваны у клиентских ролей. Добавлены чистые SQL rollback-assertions и статический Node контракт. Полной паритетности replay переходов пока нет; SQL runtime и production не проверены/не изменены.

- [x] SQL CI added: isolated PostgreSQL 17 with minimal auth.uid() mock, all migrations applied in order, economy/story shape and owner/receipt/ancestry/note rollback tests. Fixed SQL delimiter corruption in 007 and the previously malformed finalizer delimiter in 008. Node CI #104 green on corrected 007. New SQL CI initially failed at corrupted 007; latest run with both corrections not yet confirmed. No production migrations applied; a real Supabase OAuth/iPhone test is still required.

- [x] CI #106 и SQL #5 зелёные: все миграции и rollback-сценарии на чистом PostgreSQL 17. Следующий пакет — закрытый SQL fold переходов планов, семейных и жизненных событий, связей, учреждений, последствий, занятий, навыков, проектов, слухов, причинности. Проверка внутри транзакции ожидаемой вершины; история не переписывается; отдельные регрессионные проверки отклонения записей и неизменности head. Полная идентичность JS и SQL на повреждённых архивных данных не доказана. Новый CI ожидается.

- [x] Фокусированный MCP-контекст теперь сам читает исторические заметки до 8 точных имён по pinned head, с дедупликацией, лимитом 12 заметок/7000 символов, отметками пропусков и сокращённых цитат. Недоступность notes RPC не ломает каноническое чтение, но явно показана. Источники не смешиваются с знаниями героев. Добавлен transport mock test. Семантическое извлечение остаётся обязанностью рассказчика.

- [x] SQL #10 и Node #111 зелёные после исправления приоритета операторов JSONB. Добавлен реальный PostgreSQL rollback-тест staged archive upload/resume/finalize; CI #11 ожидается. Семейные обязанности теперь связывают отдельные даты исполнения с family_event (duty_id, scheduled_on), исключают уже закрытые даты из кандидатов, валидируют календарную сетку и участников, запрещают дубликат в JS и SQL. Режиссёр показывает число незакрытых дат. Новый тест добавлен, CI свежего пакета ожидается.

- [x] PostgreSQL #11 обнаружил реальную ошибку staged finalize: JSONB `||` без скобок возвращал только counts вместо полной квитанции. Исправлен приоритет `||(j.manifest->'counts')`; тест импорта теперь проверяет новый world_id, повторную квитанцию, remap и содержимое. Добавлены чистые SQL-тесты связанного исполнения семейной обязанности, дубликатов и неверной даты. Новая CI ожидается, production без изменений.

- [x] v0.19.0 PR #1 merged (ef31c96), после Node #119 и PostgreSQL #18. Облачный rollback E2E SQL прошёл с существующим владельцем, без записи auth.users и без сохранения тестовых миров. Ветка feat/npc-agency-next: интегрированное рассмотрение ресурсов, навыков, привычек, обязательств, связей и последствий для NPC. Кандидаты отмечают возможные конфликты расписаний, перемещение, состояние места и отложенные планы; неоднозначные названия мест не считаются точной доступностью. UI и регрессионный тест, CI нового пакета пока не подтверждён. NPC не выполняют действия автоматически.

- [x] PR #2 Node #121 и PostgreSQL #20 зелёные. Кандидаты следующего эпизода имеют отдельный фокус/фон, стабильные страницы и счётчики; MCP требует закреплённый head и версию правил для последующих страниц. Подготовка эпизода сама получает ограниченные производные заметки участников, не смешивая их с каноном. CI нового пакета ожидается.

- [x] Node #124 и PostgreSQL #23 зелёные. Следующий пакет: goal_opportunity из явно записанных целей без открытого плана с тем же текстом, habit_opportunity из активных привычек (не расписание). Не генерируют действия или новые факты. Фоновая выборка приоритетно даёт контекст её NPC. Режиссёр iPhone: фильтр all/focus/background, страницы, счётчики, сброс при смене фильтра. Добавлены тесты независимых возможностей и pinned MCP pagination. CI нового пакета ожидается.

- [x] Связанные инициативы NPC: совместное окно распорядка, действующие группы с актуальными членами, установленный наставник у изучаемого навыка. Кандидаты агрегированы по месту/группе без квадратичного перебора пар; до 12 участников, указаны источники и пропуски. Не считаются фактом встречи, урока или передачи знания. UI, инструкции, тест. Новая CI ожидается.

- [x] Node #128 и SQL #27 зелёные. Новый пакет: долговременные employment, market_offer, economic_agreement с участниками, ценой/зарплатой, периодом, резервом, долгом/арендой/услугой и конечными состояниями. Движок и MCP/режиссёр передают условия и проверяют известные средства/держателя конкретной вещи; без автоматической оплаты. Новая 010 миграция расширяет действующие закрытые SQL guard-функции, не меняя уже установленную 007. JS и SQL rollback tests добавлены. CI не подтверждён, 010 в облако не применена.

- [x] Оптимизация игрового цикла: get_world_context принимает фокус/место/целевое время/область и возвращает next_turn с закреплённым head, версией правил, историческими заметками и статусом автосохранения за одно чтение ancestry. Отдельный prepare_story_turn остаётся для уточнения/страниц; нет кэша между владельцами и запросами. Повторная проверка head/правил выполняется после чтения заметок. Добавлен transport-тест одного чтения. Новая CI ожидается.

- [x] Node #132/SQL #31 зелёные. Расширена ещё не установленная 010: периодическая оплата (wage/rent/debt/service/other) с календарной сеткой 1–366 дней, отдельные закрытые даты paid/waived; paid требует точный уникальный перевод этой сцены в JS и SQL. Незакрытые даты — кандидаты, не начисленный долг; частичные платежи/календарные месяцы пока отдельно. UI и тесты. CI ожидается.

- [x] v0.20.0 PR #2 merged 39c2ae7 after Node #138 and SQL #37; migration 010 installed and full live SQL rollback passed; existing counts unchanged. First public check still 0.19.0 (deployment pending). New branch feat/enterprise-and-production: enterprise and production order lifecycle, bulk stock count/receipt/consumption/transfer/production, atomic input/output, known stock checks, unique batches, integration with MCP, economy UI and scene context. Migration 011 prepared, CI and production deployment not confirmed.

- [x] Дополнены тесты атомарной передачи запасов, неизвестного остатка, совпадения состава заказа независимо от порядка ключей JSON, реального SQL commit производства и отказа при нехватке сырья. Публичная 0.20.0 подтверждена; PR #3 не объединён.

- [x] PR #3 Node #143/SQL #42 зелёные до расширения выбора. Интерактивное повествование: ориентир 1500–2500 слов, значимые остановки, свободный ответ, 2–5 вариантов. Pending/answered player_choice как отдельные метаданные сохранённой сцены; варианты не события, проверка текущего head/ветки/правил read-only validate_player_choice, ответ первым в следующей сцене, SQL запрет обхода pending пустым append. iPhone показывает вопрос и копирует ответ для чата. ChatGPT-кнопки зависят от клиента и возможности модели рендерить интерфейс; fallback номера/текст. Реальный OAuth и интерактивный сеанс не проверены. CI нового пакета ожидается.

- [x] Выбор игрока: direct SQL commit также требует точную завершающую цитату и правильный тип события, не позволяет считать меню выполнением NPC-плана; тесты stale/forged/duplicate/bypass, альтернативной ветки и MCP read-only. Последняя CI ожидается. Автоматическое доказательство того, что ответ действительно отправил пользователь, не обеспечивается: рассказчик обязан не фабриковать ввод; direct revision RPC остаётся отдельной проверкой.


## Private mobile reader — candidate
- [x] Direct fragment links for already committed scenes; owner authentication, exact scene/world identity, active-ancestry check and alternate-branch warning; standalone read-only reader, font size, copy link in the existing chronicle. MCP save_scene and get_story_scene return read_url. No new SQL, external API calls, credentials or changes to story data. PWA caches the static module only. Added unit tests.
- [ ] CI, live deployment and authenticated iPhone verification pending. General external narrator/API integration is not part of this change.
