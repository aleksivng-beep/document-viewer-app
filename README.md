# Document Viewer

Просмотрщик документов с аннотациями на Angular 20. Можно зумить, добавлять заметки и таскать их по документу.

## Реализация

**Drag & Drop**  
Native events (`mousedown`/`mousemove`/`mouseup`) с учетом зума. Host bindings вместо @HostListener.

**Signals**  
Вместо ngOnInit + subscribe → toSignal() + switchMap(). Вместо мутаций → .update() с новым массивом.

## Что можно добавить

- Touch-события для мобилок
- Границы для аннотаций
- Сохранение на бэкенд
- Undo/Redo

## Известные проблемы

**Координаты при resize**  
Могут поехать. Решение: хранить координаты в процентах, а не пикселях.

**Аннотации уходят за границы**  
Решение: добавить `Math.max(0, Math.min(newX, pageWidth))` при перемещении.

---

## Плюсы

- Signals-first архитектура
- Zoneless change detection
- Иммутабельные обновления
- TypeScript strict

## Минусы

- Только мышь (нет touch)
- Нет сохранения
- Нет undo/redo
