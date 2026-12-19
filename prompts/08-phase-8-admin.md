# TASK 08 — PHASE 8: ADMIN DASHBOARD

Pastikan payment dan subscription sudah diuji.

## Implementasi
- role/permission model yang jelas
- admin overview
- user management
- invitation moderation/management
- template CRUD dan publish state
- subscription plans
- order/payment monitoring
- analytics operasional
- admin activity log

## Security
Admin checks harus dilakukan di server dan pada data layer/API. Menyembunyikan link admin di UI bukan authorization. Audit setiap aksi sensitif. Jangan membuat akun admin default dengan password hardcoded.

## QA
Uji admin sah, user biasa, user tanpa session, akses API langsung, dan audit log untuk aksi penting.
