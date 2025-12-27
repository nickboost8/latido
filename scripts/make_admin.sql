-- Run this in the Supabase SQL Editor to make a user an admin
-- Replace 'nickboost8@gmail.com' with the user's email if different

UPDATE auth.users
SET raw_user_meta_data = 
  CASE 
    WHEN raw_user_meta_data IS NULL THEN '{"is_admin": true}'::jsonb
    ELSE raw_user_meta_data || '{"is_admin": true}'::jsonb
  END
WHERE email = 'nickboost8@gmail.com';

-- Verify the update
SELECT email, raw_user_meta_data 
FROM auth.users 
WHERE email = 'nickboost8@gmail.com';
