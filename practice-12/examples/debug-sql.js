// Демонстрация собранного SQL без подключения к базе:
// node examples/debug-sql.js
import { buildListTasksQuery } from '../src/query-builders.js';

const filters = { completed: false };
const { text, values } = buildListTasksQuery(filters);

console.log('Фильтр:', filters);
console.log('SQL:', text);

console.table([
  { часть: 'SELECT', значение: 'id, title, completed, priority, category_id AS "categoryId"' },
  { часть: 'FROM', значение: 'public.tasks' },
  { часть: 'WHERE', значение: 'completed = $1' },
  { часть: 'ORDER BY', значение: 'id' },
]);

console.table(values.map((value, i) => ({ плейсхолдер: '$' + (i + 1), значение: value })));