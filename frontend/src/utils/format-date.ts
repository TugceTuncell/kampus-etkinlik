const MONTHS_TR = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];

export function apiDateToInputDate(apiDate: string): string {
  const parts = apiDate.split("-");
  if (parts.length !== 3 || parts[2].length !== 4) return apiDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

export function inputDateToApiDate(inputDate: string): string {
  const parts = inputDate.split("-");
  if (parts.length !== 3 || parts[0].length !== 4) return inputDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

export function formatDate(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length === 3 && parts[0].length === 2 && parts[2].length === 4) {
    const monthName = MONTHS_TR[Number(parts[1]) - 1];
    if (monthName) return `${Number(parts[0])} ${monthName} ${parts[2]}`;
  }
  return new Date(dateStr).toLocaleDateString("tr-TR", {
    day: "numeric", month: "long", year: "numeric",
  });
}