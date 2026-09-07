/**
 * Public URL for a file whose path is stored **bucket-prefixed**
 * (e.g. `listing-photos/<listing-id>/0.jpg`), which is how `listing_photos`
 * / `member_objects.photo_path` / `profiles.avatar_url` all keep it.
 * Mirrors the Flutter app's `storagePublicUrl` (lib/core/data/storage.dart).
 */
export function storagePublicUrl(storagePath: string): string {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${storagePath}`;
}
