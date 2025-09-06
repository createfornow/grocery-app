-- Reset admin user with correct password hash
-- Run this if the admin user exists but password doesn't work

DELETE FROM "User" WHERE email = 'ravi@gmail.com';

INSERT INTO "User" (
  id,
  email,
  name,
  password,
  role,
  "createdAt",
  "updatedAt"
) VALUES (
  'admin-001',
  'ravi@gmail.com',
  'Admin User',
  '$2a$12$LQv3c1yqBw2uuCD4mi8uve8B6R2v0o0dDomKD90A.roqSTWxhiQHy', -- Ravi@123
  'ADMIN',
  datetime('now'),
  datetime('now')
);
