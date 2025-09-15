/*
 *
 * #1
 *
 * Технічне завдання для розробки функції "isDebugMode"
 *
 * Задача:
 * Розробити функцію, яка визначає чи знаходиться додаток у режимі відладки, виходячи зі значення змінної середовища `NODE_ENV`.
 * Функція повинна аналізувати стан середовища і відповідно повертати булеве значення, яке індикує режим відладки.
 * Додатково функція забезпечує логування процесу перевірки для допомоги у розумінні поточного стану виконання та середовища.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - Не потребує вхідних параметрів.
 *
 * 2. Визначення режиму відладки:
 *  - Функція `isDebugMode()` перевіряє значення змінної середовища `NODE_ENV`.
 *  - Повертає `true`, якщо `NODE_ENV` дорівнює 'development'.
 *  - Повертає `false`, якщо `NODE_ENV` має будь-яке інше значення або не встановлено.
 *
 * 3. Логування:
 *  - Логування поверненого значення у консоль перед завершенням функції.
 *  - Опційно, логування поточного значення `NODE_ENV` для кращого розуміння стану середовища.
 *
 * Технічні вимоги:
 * - Строга перевірка рівності використовуючи оператор `===`.
 * - Запис функції має бути виконаний з використанням стрілкової функції для підтримки сучасних стандартів ES6+.
 * - Код має бути написаний чисто і чітко, з урахуванням потенційних розширень для додаткових перевірок середовища.
 *
 */

const isDebugMode = () => {
  // Прагматичне читання змінної оточення у Node і браузері (наприклад, Vite/Webpack define)
  const env =
    (typeof process !== "undefined" &&
      process?.env?.NODE_ENV) ||
    (typeof globalThis !== "undefined" &&
      globalThis?.NODE_ENV) ||
    undefined;

  const result = env === "development";
  // Опційне логування значення NODE_ENV + результат
  // (У реальних системах чутливі речі краще не логувати або керувати рівнем логів)
  console.log(`[isDebugMode] NODE_ENV: ${String(env)} -> debug: ${result}`);
  return result;
};

/*
 *
 * #2
 *
 * Технічне завдання для розробки функцій "encodeToBase64", "encodeToHex", "decodeFromBase64", і "decodeFromHex"
 *
 * Задача:
 * Розробити набір функцій, які забезпечують кодування та декодування рядків.
 * Функції повинні дозволяти об'єднувати вхідні параметри у рядок з роздільником та кодувати або декодувати його у формати Base64 і Hex.
 * Ці функції мають бути гнучкими для обробки довільної кількості рядків та забезпечувати чітке логування процесів кодування та декодування.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - Довільна кількість рядків як параметри функцій.
 *
 * 2. Операції кодування:
 *  - Використання функції `encodeToBase64(...args)`: об'єднання всіх аргументів у рядок з роздільником `:` і кодування його в формат base64.
 *  - Використання функції `encodeToHex(...args)`: об'єднання всіх аргументів у рядок з роздільником `:` і кодування його в шістнадцятковий формат.
 *
 * 3. Операції декодування:
 *  - Використання функції `decodeFromBase64(base64String)`: декодування рядка з формату base64 у звичайний рядок.
 *  - Використання функції `decodeFromHex(hexString)`: декодування рядка з шістнадцяткового формату у звичайний рядок.
 *
 * 4. Логування:
 *  - Логування отриманих даних у консоль при виклику кожної з функцій.
 *  - Логування можливих помилок в процесі кодування/декодування.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), зокрема rest-параметрів для збору аргументів.
 * - Належне управління помилками та виключеннями.
 * - Код має бути чистим, добре структурованим, зі зрозумілими назвами змінних та функцій.
 *
 */


// Допоміжні утиліти для кодування/декодування
const toBytes = (str) => {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(str);
  }
  // Fallback (дуже рідкісний кейс): Node без TextEncoder (старі версії)
  if (typeof Buffer !== "undefined") {
    return Buffer.from(str, "utf8");
  }
  throw new Error("TextEncoder/Buffer is not available in this environment.");
};

const fromBytes = (bytes) => {
  if (typeof TextDecoder !== "undefined") {
    return new TextDecoder().decode(bytes);
  }
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes).toString("utf8");
  }
  throw new Error("TextDecoder/Buffer is not available in this environment.");
};

// Base64 <-> bytes
const bytesToBase64 = (bytes) => {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes).toString("base64");
  }
  // Браузерний шлях
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  // btoa працює з Latin-1/bytes, а ми вже підготували binary з 0..255
  return btoa(binary);
};

const base64ToBytes = (b64) => {
  if (typeof Buffer !== "undefined") {
    return Uint8Array.from(Buffer.from(b64, "base64"));
  }
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
};

// Hex <-> bytes
const bytesToHex = (bytes) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

const hexToBytes = (hex) => {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    out[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return out;
};


const ARG_DELIMITER = ":";

const logArgs = (fnName, args) => {
  const preview = args.map((v) =>
    typeof v === "string" ? `str(${v.length})` : `${typeof v}`
  );
  console.log(`[${fnName}] input:`, preview.join(", "));
};


// Функції для кодування даних з довільною кількістю аргументів
const encodeToBase64 = (...args) => {
  logArgs("encodeToBase64", args);
  try {
    const joined = args.join(ARG_DELIMITER);
    const b64 = bytesToBase64(toBytes(joined));
    console.log(`[encodeToBase64] success: len=${b64.length}`);
    return b64;
  } catch (err) {
    console.error("[encodeToBase64] error:", err);
    throw err;
  }
};

const encodeToHex = (...args) => {
  logArgs("encodeToHex", args);
  try {
    const joined = args.join(ARG_DELIMITER);
    const hex = bytesToHex(toBytes(joined));
    console.log(`[encodeToHex] success: len=${hex.length}`);
    return hex;
  } catch (err) {
    console.error("[encodeToHex] error:", err);
    throw err;
  }
};

// Функції для декодування даних
const decodeFromBase64 = (base64String) => {
  console.log(`[decodeFromBase64] input: str(${(base64String || "").length})`);
  try {
    const bytes = base64ToBytes(base64String);
    const decoded = fromBytes(bytes);
    console.log("[decodeFromBase64] success");
    return decoded;
  } catch (err) {
    console.error("[decodeFromBase64] error:", err);
    throw err;
  }
};

const decodeFromHex = (hexString) => {
  console.log(`[decodeFromHex] input: str(${(hexString || "").length})`);
  try {
    const bytes = hexToBytes(hexString);
    const decoded = fromBytes(bytes);
    console.log("[decodeFromHex] success");
    return decoded;
  } catch (err) {
    console.error("[decodeFromHex] error:", err);
    throw err;
  }
};

// ! Приклад використання:
const base64Encoded = encodeToBase64('john@email.com', '123', 'extraData')
console.log('Base64 Encoded:', base64Encoded)

const hexEncoded = encodeToHex('john@email.com', '123', 'extraData')
console.log('Hex Encoded:', hexEncoded)

const base64Decoded = decodeFromBase64(base64Encoded)
console.log('Base64 Decoded:', base64Decoded)

const hexDecoded = decodeFromHex(hexEncoded)
console.log('Hex Decoded:', hexDecoded)

/*
 *
 * #3
 *
 * Технічне завдання для розробки функцій "safeDecodeFromBase64" та "safeDecodeFromHex"
 *
 * Задача:
 * Розробити функції для безпечного декодування даних з форматів base64 та hex.
 * Функції повинні перевіряти валідність вхідних рядків і забезпечувати відповідні повідомлення про помилки та логування успішного виконання.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `base64String` та `hexString`: рядки, які мають бути декодовані відповідно з форматів base64 та hex.
 *
 * 2. Операції декодування з перевіркою:
 *  - Використання функції `safeDecodeFromBase64(base64String)`: перевірка на валідність рядка у форматі base64 перед декодуванням, повернення декодованого рядка або помилки при невалідних даних.
 *  - Використання функції `safeDecodeFromHex(hexString)`: перевірка на валідність рядка у шістнадцятковому форматі перед декодуванням, повернення декодованого рядка або помилки при невалідних даних.
 *
 * 3. Обробка помилок:
 *  - Якщо декодування не вдається через невалідність вхідних даних, функції викидають помилку з інформативним повідомленням (`Invalid base64 string` або `Invalid hex string`).
 *  - Забезпечення прозорого інформування користувача про помилку при її виникненні.
 *
 * 4. Логування:
 *  - Логування декодованих даних у консоль при успішному декодуванні.
 *  - Логування помилок у консоль при їх виникненні.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), зокрема регулярних виразів для перевірки формату вхідних даних.
 * - Належне управління помилками та виключеннями.
 * - Код має бути чистим, добре структурованим, зі зрозумілими назвами змінних та функцій.
 *
 */

const isValidBase64 = (s) => {
  if (typeof s !== "string") return false;
  if (s.length === 0 || s.length % 4 !== 0) return false;
  return /^[A-Za-z0-9+/]*={0,2}$/.test(s);
};

// Валідація hex:
// - парна довжина
// - тільки [0-9a-fA-F]
const isValidHex = (s) => {
  if (typeof s !== "string") return false;
  if (s.length === 0 || s.length % 2 !== 0) return false;
  return /^[0-9a-fA-F]+$/.test(s);
};

const safeDecodeFromBase64 = (base64String) => {
  console.log(
    `[safeDecodeFromBase64] input: str(${(base64String || "").length})`
  );
  try {
    if (!isValidBase64(base64String)) {
      console.error("[safeDecodeFromBase64] invalid format");
      throw new Error("Invalid base64 string");
    }
    const result = decodeFromBase64(base64String);
    console.log("[safeDecodeFromBase64] success");
    return result;
  } catch (err) {
    // Прозоре інформування
    if (err?.message === "Invalid base64 string") throw err;
    console.error("[safeDecodeFromBase64] error:", err);
    throw new Error("Invalid base64 string");
  }
};

const safeDecodeFromHex = (hexString) => {
  console.log(`[safeDecodeFromHex] input: str(${(hexString || "").length})`);
  try {
    if (!isValidHex(hexString)) {
      console.error("[safeDecodeFromHex] invalid format");
      throw new Error("Invalid hex string");
    }
    const result = decodeFromHex(hexString);
    console.log("[safeDecodeFromHex] success");
    return result;
  } catch (err) {
    if (err?.message === "Invalid hex string") throw err;
    console.error("[safeDecodeFromHex] error:", err);
    throw new Error("Invalid hex string");
  }
};

// ! Приклад використання:
const safeBase64Decoded = safeDecodeFromBase64(base64Encoded)
console.log('Safe Base64 Decoded:', safeBase64Decoded)
//
const safeHexDecoded = safeDecodeFromHex(hexEncoded)
console.log('Safe Hex Decoded:', safeHexDecoded)

export {
  isDebugMode,
  encodeToBase64,
  encodeToHex,
  decodeFromBase64,
  decodeFromHex,
  safeDecodeFromBase64,
  safeDecodeFromHex
}
