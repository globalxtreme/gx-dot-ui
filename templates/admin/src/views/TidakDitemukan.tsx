import { Button, EmptyState } from '@globalxtreme/dot-ui';
import { navigate } from '../router';

/** Halaman untuk alamat yang tidak ada di daftar halaman. */
export function HalamanTidakDitemukan() {
  return (
    <main className="xui-page">
      <EmptyState
        icon="signpost-split"
        title="Halaman tidak ditemukan"
        description="Alamat yang Anda buka tidak ada. Periksa lagi alamatnya, atau kembali ke dasbor."
        actions={<Button onClick={() => navigate('/')}>Kembali ke dasbor</Button>}
      />
    </main>
  );
}
