-- ============================================================
-- Migration 001: Create roles, users, profiles tables (Oracle)
-- ============================================================

-- 1. ROLES
CREATE TABLE roles (
    id         VARCHAR2(36)  DEFAULT SYS_GUID() NOT NULL,
    code       VARCHAR2(50)  NOT NULL,
    name       VARCHAR2(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
    CONSTRAINT pk_roles PRIMARY KEY (id),
    CONSTRAINT uq_roles_code UNIQUE (code)
);

INSERT INTO roles (code, name) VALUES ('admin',   'Administrator');
INSERT INTO roles (code, name) VALUES ('teacher', 'Teacher');
INSERT INTO roles (code, name) VALUES ('student', 'Student');
COMMIT;


-- 2. USERS
CREATE TABLE users (
    id            VARCHAR2(36)  DEFAULT SYS_GUID() NOT NULL,
    username      VARCHAR2(255) NOT NULL,
    password_hash VARCHAR2(255) NOT NULL,
    is_active     NUMBER(1,0)   DEFAULT 1 NOT NULL,
    created_at    TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
    updated_at    TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
    CONSTRAINT pk_users          PRIMARY KEY (id),
    CONSTRAINT uq_users_username UNIQUE (username),
    CONSTRAINT ck_users_is_active CHECK (is_active IN (0, 1))
);

CREATE INDEX idx_users_username ON users (username);


-- 3. PROFILES
CREATE TABLE profiles (
    id          VARCHAR2(36)  NOT NULL,
    full_name   VARCHAR2(200),
    avatar_url  VARCHAR2(2000),
    role_id     VARCHAR2(36),
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
    updated_at  TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
    CONSTRAINT pk_profiles         PRIMARY KEY (id),
    CONSTRAINT fk_profiles_user    FOREIGN KEY (id)      REFERENCES users (id)  ON DELETE CASCADE,
    CONSTRAINT fk_profiles_role    FOREIGN KEY (role_id) REFERENCES roles (id)  ON DELETE SET NULL
);

CREATE INDEX idx_profiles_role_id ON profiles (role_id);


-- 4. Trigger: auto-update updated_at on USERS
CREATE OR REPLACE TRIGGER trg_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
BEGIN
    :NEW.updated_at := SYSTIMESTAMP;
END;
/

-- 5. Trigger: auto-update updated_at on PROFILES
CREATE OR REPLACE TRIGGER trg_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW
BEGIN
    :NEW.updated_at := SYSTIMESTAMP;
END;
/
