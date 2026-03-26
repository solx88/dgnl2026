"""
Generate bcrypt password hashes and print the final seed SQL.
Run: python scripts/generate_seed.py
"""
from passlib.context import CryptContext

pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")

users = [
    {
        "id":        "A0000000-0000-0000-0000-000000000001",
        "username":  "admin@dgnl.vn",
        "password":  "Admin@2026",
        "full_name": "Administrator",
        "role":      "admin",
    },
    {
        "id":        "A0000000-0000-0000-0000-000000000002",
        "username":  "user@dgnl.vn",
        "password":  "User@2026",
        "full_name": "Default User",
        "role":      "student",
    },
]

print("DECLARE")
print("    v_role_id VARCHAR2(36);")
print("BEGIN")

for u in users:
    hashed = pwd_ctx.hash(u["password"])
    print(f"\n    -- {u['username']}  /  {u['password']}")
    print(f"    INSERT INTO users (id, username, password_hash, is_active)")
    print(f"    VALUES ('{u['id']}', '{u['username']}', '{hashed}', 1);")
    print(f"    SELECT id INTO v_role_id FROM roles WHERE code = '{u['role']}';")
    print(f"    INSERT INTO profiles (id, full_name, role_id)")
    print(f"    VALUES ('{u['id']}', '{u['full_name']}', v_role_id);")

print("\n    COMMIT;")
print("END;")
print("/")
