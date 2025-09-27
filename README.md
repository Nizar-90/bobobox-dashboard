# Bobobox Unit Management Dashboard

Ini adalah proyek take-home assignment untuk posisi Software Engineer (Full Stack) di Bobobox. Aplikasi ini adalah dashboard sederhana untuk membantu tim operasional melacak dan mengelola status unit kapsul dan kabin.

## Tampilan Aplikasi

**Tampilan Desktop:**

![Tampilan Dashboard Desktop](./screenshots/desktop-view.png)

**Tampilan Responsif di Perangkat Mobile:**

![Tampilan Dashboard Mobile](./screenshots/mobile-view.png)

## Tech Stack yang Digunakan

-   **Backend**: Fastify, TypeScript, Prisma
-   **Testing**: Jest, ts-jest, jest-mock-extended
-   **Frontend**: Next.js, TypeScript
-   **Database**: PostgreSQL
-   **Containerization**: Docker & Docker Compose

---

## Cara Menjalankan Aplikasi

Pastikan Docker Desktop sudah terinstal dan berjalan di komputer Anda.

1.  **Ekstrak File ZIP**
    Ekstrak konten dari file ZIP ini ke sebuah folder di komputer Anda.

2.  **Jalankan dengan Docker Compose**
    Buka terminal di dalam folder proyek yang sudah diekstrak, lalu jalankan perintah berikut. Perintah ini akan membangun *image* untuk backend dan frontend, serta menjalankan semua layanan.
    ```bash
    docker-compose up --build
    ```

3.  **Akses Aplikasi**
    -   **Frontend**: Buka browser dan kunjungi `http://localhost:3000`
    -   **Backend API**: Dapat diakses di `http://localhost:3001`

4.  **Menjalankan Unit Tests (Opsional)** 
    Untuk menjalankan unit test pada logika bisnis di backend, buka terminal **baru**, masuk ke direktori backend, dan jalankan perintah:
    ```bash
    cd backend
    npm test
    ```

---

## Bonus Points yang Diselesaikan Sesuai dengan kriteria evaluasi, proyek ini mengimplementasikan poin bonus berikut:

-   **Unit/Integration tests**: Unit test telah dibuat untuk logika bisnis yang paling krusial (aturan transisi status `Occupied` -> `Available`). Tes ini berada di `backend/src/services/unit.service.test.ts` dan menggunakan **Jest** dengan **Prisma Mock** untuk memastikan pengujian berjalan secara terisolasi tanpa perlu koneksi database.

-   **Simple configuration (docker-compose.yml)**: Seluruh aplikasi (frontend, backend, database) diorkestrasi menggunakan satu file `docker-compose.yml`. Ini menjamin bahwa lingkungan pengembangan konsisten, portabel, dan sangat mudah untuk dijalankan oleh siapa saja hanya dengan satu perintah.

---

## Penjelasan Pilihan Teknis & Arsitektur

* **Backend (Fastify & Prisma)**: Saya memilih **Fastify** karena performanya yang sangat cepat dan overhead yang rendah. **Prisma** saya gunakan sebagai ORM untuk berinteraksi dengan **PostgreSQL** karena menyediakan *type-safety* end-to-end, yang secara signifikan mengurangi potensi *bug*.

* **Frontend (Next.js)**: **Next.js** dipilih karena merupakan standar industri untuk aplikasi React yang modern. Penggunaan **TypeScript** di frontend dan backend memastikan konsistensi dan keamanan tipe di seluruh aplikasi.

* **Docker Compose**: Digunakan untuk menyederhanakan proses setup dan memastikan konsistensi lingkungan pengembangan.

---

## Implementasi Aturan Bisnis

Aturan bisnis utama adalah **"sebuah unit tidak bisa diubah statusnya dari `Occupied` langsung menjadi `Available`"**.

-   **Lokasi Implementasi**: Logika ini diimplementasikan sepenuhnya di **backend**, tepatnya di dalam file `backend/src/services/unit.service.ts` pada fungsi `updateUnitStatus`.

-   **Alasan**: Menempatkan validasi ini di backend adalah **wajib** untuk menjamin integritas dan keamanan data. Jika logika ini hanya ada di frontend, seorang pengguna teknis dapat dengan mudah mem-bypass-nya. Dengan validasi di sisi server, aturan ini akan selalu ditegakkan dan dibuktikan validitasnya melalui unit test.