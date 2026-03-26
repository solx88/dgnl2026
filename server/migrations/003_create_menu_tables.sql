-- ============================================================
-- Migration 003: Menu system (menu_groups, menu_items, role_menus)
-- ============================================================

-- 1. MENU_GROUPS
CREATE TABLE menu_groups (
    id         VARCHAR2(36)  DEFAULT SYS_GUID() NOT NULL,
    code       VARCHAR2(50)  NOT NULL,
    label      VARCHAR2(100) NOT NULL,
    sort_order NUMBER(5,0)   DEFAULT 0 NOT NULL,
    CONSTRAINT pk_menu_groups      PRIMARY KEY (id),
    CONSTRAINT uq_menu_groups_code UNIQUE (code)
);

-- 2. MENU_ITEMS
CREATE TABLE menu_items (
    id         VARCHAR2(36)  DEFAULT SYS_GUID() NOT NULL,
    group_id   VARCHAR2(36)  NOT NULL,
    code       VARCHAR2(50)  NOT NULL,
    label      VARCHAR2(100) NOT NULL,
    path       VARCHAR2(200) NOT NULL,
    icon_name  VARCHAR2(50),
    sort_order NUMBER(5,0)   DEFAULT 0 NOT NULL,
    CONSTRAINT pk_menu_items         PRIMARY KEY (id),
    CONSTRAINT uq_menu_items_code    UNIQUE (code),
    CONSTRAINT fk_menu_items_group   FOREIGN KEY (group_id) REFERENCES menu_groups (id) ON DELETE CASCADE
);

CREATE INDEX idx_menu_items_group_id ON menu_items (group_id);

-- 3. ROLE_MENUS (junction: role → menu items)
CREATE TABLE role_menus (
    role_id      VARCHAR2(36) NOT NULL,
    menu_item_id VARCHAR2(36) NOT NULL,
    CONSTRAINT pk_role_menus           PRIMARY KEY (role_id, menu_item_id),
    CONSTRAINT fk_role_menus_role      FOREIGN KEY (role_id)      REFERENCES roles      (id) ON DELETE CASCADE,
    CONSTRAINT fk_role_menus_menu_item FOREIGN KEY (menu_item_id) REFERENCES menu_items (id) ON DELETE CASCADE
);

CREATE INDEX idx_role_menus_role_id ON role_menus (role_id);

-- ============================================================
-- Seed: Menu Groups
-- ============================================================
INSERT INTO menu_groups (code, label, sort_order) VALUES ('general',        'Tổng quan',  1);
INSERT INTO menu_groups (code, label, sort_order) VALUES ('administration', 'Quản trị',   2);
INSERT INTO menu_groups (code, label, sort_order) VALUES ('workspace',      'Công việc',  3);
COMMIT;

-- ============================================================
-- Seed: Menu Items
-- ============================================================
-- Group: general
INSERT INTO menu_items (group_id, code, label, path, icon_name, sort_order)
SELECT id, 'dashboard', 'Dashboard',   '/dashboard', 'LayoutDashboard', 1 FROM menu_groups WHERE code = 'general';

INSERT INTO menu_items (group_id, code, label, path, icon_name, sort_order)
SELECT id, 'profile', 'Hồ sơ cá nhân', '/profile', 'UserCircle', 2 FROM menu_groups WHERE code = 'general';

-- Group: administration
INSERT INTO menu_items (group_id, code, label, path, icon_name, sort_order)
SELECT id, 'users', 'Quản lý người dùng', '/admin/users', 'Users', 1 FROM menu_groups WHERE code = 'administration';

INSERT INTO menu_items (group_id, code, label, path, icon_name, sort_order)
SELECT id, 'roles', 'Phân quyền', '/admin/roles', 'Shield', 2 FROM menu_groups WHERE code = 'administration';

INSERT INTO menu_items (group_id, code, label, path, icon_name, sort_order)
SELECT id, 'settings', 'Cài đặt hệ thống', '/admin/settings', 'Settings', 3 FROM menu_groups WHERE code = 'administration';

INSERT INTO menu_items (group_id, code, label, path, icon_name, sort_order)
SELECT id, 'logs', 'Nhật ký hoạt động', '/admin/logs', 'FileText', 4 FROM menu_groups WHERE code = 'administration';

-- Group: workspace
INSERT INTO menu_items (group_id, code, label, path, icon_name, sort_order)
SELECT id, 'tasks', 'Công việc của tôi', '/tasks', 'CheckSquare', 1 FROM menu_groups WHERE code = 'workspace';

INSERT INTO menu_items (group_id, code, label, path, icon_name, sort_order)
SELECT id, 'reports', 'Báo cáo', '/reports', 'BarChart2', 2 FROM menu_groups WHERE code = 'workspace';

COMMIT;

-- ============================================================
-- Seed: Role → Menu permissions
-- ============================================================
-- admin: tất cả menu items
INSERT INTO role_menus (role_id, menu_item_id)
SELECT r.id, mi.id FROM roles r, menu_items mi WHERE r.code = 'admin';

-- teacher: general + workspace
INSERT INTO role_menus (role_id, menu_item_id)
SELECT r.id, mi.id FROM roles r
JOIN menu_items mi ON mi.group_id IN (
    SELECT id FROM menu_groups WHERE code IN ('general', 'workspace')
)
WHERE r.code = 'teacher';

-- student: general only
INSERT INTO role_menus (role_id, menu_item_id)
SELECT r.id, mi.id FROM roles r
JOIN menu_items mi ON mi.group_id IN (
    SELECT id FROM menu_groups WHERE code = 'general'
)
WHERE r.code = 'student';

COMMIT;
