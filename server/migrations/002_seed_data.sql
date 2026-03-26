-- ============================================================
-- Migration 002: Seed admin and default user
-- ============================================================
-- Passwords (bcrypt, cost=12):
--   admin  →  Admin@2026
--   user   →  User@2026
--
-- Regenerate hashes anytime with Python:
--   from passlib.context import CryptContext
--   print(CryptContext(schemes=["bcrypt"]).hash("Admin@2026"))
-- ============================================================

DECLARE
    v_admin_role_id  VARCHAR2(36);
    v_student_role_id VARCHAR2(36);
    v_admin_id       VARCHAR2(36) := 'A0000000-0000-0000-0000-000000000001';
    v_user_id        VARCHAR2(36) := 'A0000000-0000-0000-0000-000000000002';
BEGIN
    -- Lấy role id
    SELECT id INTO v_admin_role_id   FROM roles WHERE code = 'admin';
    SELECT id INTO v_student_role_id FROM roles WHERE code = 'student';

    -- ── ADMIN ──────────────────────────────────────────────
    INSERT INTO users (id, username, password_hash, is_active)
    VALUES (
        v_admin_id,
        'admin',
        '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TiGc.V1YhB.JijS9TyB9HLHaCm2C',
        1
    );

    INSERT INTO profiles (id, full_name, role_id)
    VALUES (v_admin_id, 'Administrator', v_admin_role_id);

    -- ── DEFAULT USER ───────────────────────────────────────
    INSERT INTO users (id, username, password_hash, is_active)
    VALUES (
        v_user_id,
        'user',
        '$2b$12$EXRkfkdmXn2gzds2SSitu.MW9.TNZyLMKfu/6hMF2q3cYkLcFYEku',
        1
    );

    INSERT INTO profiles (id, full_name, role_id)
    VALUES (v_user_id, 'Default User', v_student_role_id);

    COMMIT;
END;
/
