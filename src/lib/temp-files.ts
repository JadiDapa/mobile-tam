import { Directory, File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

/**
 * Folder di dalam cache aplikasi tempat modul native menaruh file sementara:
 * `expo-camera` (`takePictureAsync`) menulis ke `cache/Camera`, `expo-image-picker`
 * menyalin hasil pilihan/crop ke `cache/ImagePicker`. Keduanya tidak pernah
 * dihapus otomatis — Android baru membersihkan cache kalau penyimpanan hampir
 * penuh — jadi setiap foto absen (2–5 MB resolusi penuh) menumpuk terus.
 */
const NATIVE_TEMP_DIRS = ['Camera', 'ImagePicker'] as const;

function isInsideCache(uri: string) {
  return uri.startsWith(Paths.cache.uri);
}

/**
 * Hapus satu file sementara setelah selesai dipakai (mis. sudah di-upload).
 * Hanya menghapus file di dalam folder cache aplikasi — URI di luar itu
 * (mis. foto asli di galeri pengguna) diabaikan. Tidak pernah melempar error:
 * file yang gagal dihapus tetap akan dibersihkan oleh `clearNativeTempFiles`.
 */
export function deleteTempFile(uri: string | null | undefined) {
  if (!uri || Platform.OS === 'web' || !isInsideCache(uri)) return;

  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch (error) {
    console.warn('[temp-files] gagal menghapus file sementara', error);
  }
}

/**
 * Bersihkan semua sisa file sementara kamera & image picker. Dipanggil sekali
 * saat aplikasi dibuka — saat itu belum ada foto yang sedang dipakai. Modul
 * native membuat ulang foldernya sendiri saat dibutuhkan lagi.
 */
export function clearNativeTempFiles() {
  if (Platform.OS === 'web') return;

  for (const name of NATIVE_TEMP_DIRS) {
    try {
      const directory = new Directory(Paths.cache, name);
      if (directory.exists) directory.delete();
    } catch (error) {
      console.warn(`[temp-files] gagal membersihkan cache/${name}`, error);
    }
  }
}
