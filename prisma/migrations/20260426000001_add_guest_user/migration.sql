-- Insert the permanent guest user if it doesn't exist
INSERT INTO "User" (id, email, name, password, role, "createdAt")
VALUES (
  'guest-user-0000000001',
  'guest@wordsmart.local',
  'WordSmart User',
  'no-auth-required',
  'user',
  NOW()
)
ON CONFLICT (email) DO NOTHING;
