// Menggabungkan nama class. Nilai kosong, false, null, dan undefined dilewati.
export type ClassValue = string | false | null | undefined;

export function cx(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ');
}
