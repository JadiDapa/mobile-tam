import { router } from "expo-router";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui/text";

import { type IoniconsIconName } from "@/components/icon";
import { IconSquare } from "@/components/ui/icon-square";
import type { Me } from "@/lib/queries";

type MenuItem = {
  icon: IoniconsIconName;
  label: string;
  /** Wajib: menu tanpa tujuan tidak ditampilkan sama sekali. */
  href: Parameters<typeof router.push>[0];
  /** Kosong = tampil untuk semua role. */
  roles?: Me["role"][];
};

const MENU_ITEMS: MenuItem[] = [
  { icon: "checkmark-done-outline", label: "Absensi", href: "/(tabs)/(histori)" },
  { icon: "document-text-outline", label: "Izin", href: "/(tabs)/(izin)" },
  { icon: "timer-outline", label: "Lembur", href: "/(tabs)/(lembur)" },
  { icon: "briefcase-outline", label: "Dinas Luar", href: "/dinas-luar" },
  { icon: "person-outline", label: "Profil", href: "/(tabs)/(profile)" },
  { icon: "document-outline", label: "Dokumen", href: "/employee-data-documents" },
  {
    icon: "bar-chart-outline",
    label: "Rekapan Absen",
    href: "/rekapan-absen",
    roles: ["ADMIN", "SUPERVISOR", "MANAGER"],
  },
  {
    icon: "people-outline",
    label: "Daftar Pengguna",
    href: "/admin-users",
    roles: ["ADMIN", "SUPERVISOR", "MANAGER"],
  },
];

/**
 * Jumlah menu berbeda per role (6 untuk staff, 8 untuk admin/supervisor/manager),
 * jadi jumlah kolom dipilih supaya setiap baris terisi penuh: kelipatan 4 → 4
 * kolom, kelipatan 3 → 3 kolom. Selain itu tetap 4 kolom dan baris terakhir
 * diletakkan di tengah agar tidak ada celah menggantung di sisi kanan.
 */
function columnClassFor(count: number) {
  if (count % 4 !== 0 && count % 3 === 0) return "w-1/3";
  return "w-1/4";
}

export function MenuGrid({ role }: { role?: Me["role"] }) {
  const items = MENU_ITEMS.filter((item) => !item.roles || (role && item.roles.includes(role)));
  const columnClass = columnClassFor(items.length);

  return (
    <View className="flex-row flex-wrap justify-center">
      {items.map((item) => (
        <Pressable
          key={item.label}
          onPress={() => router.push(item.href)}
          className={`${columnClass} items-center gap-2 py-2`}
        >
          <IconSquare icon={item.icon} />
          <Text
            numberOfLines={1}
            className="text-center text-xs font-medium text-muted-foreground"
          >
            {item.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
