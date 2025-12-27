import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    console.error('Error: Required environment variables are missing.')
    console.error('Please ensure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set.')
    console.error('Usage: SUPABASE_SERVICE_ROLE_KEY=... npx tsx scripts/grant-admin.ts')
    process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
})

async function grantAdmin(email: string) {
    console.log(`Searching for user: ${email}...`)

    // Find the user by email
    // Note: List users requires service role
    const { data: { users }, error: listError } = await supabase.auth.admin.listUsers()

    if (listError) {
        console.error('Error listing users:', listError.message)
        return
    }

    const user = users.find(u => u.email === email)

    if (!user) {
        console.error(`User with email ${email} not found.`)
        console.error('Please ensure the user has signed up first.')
        return
    }

    console.log(`Found user ${user.id}. Granting admin privileges...`)

    const { data, error: updateError } = await supabase.auth.admin.updateUserById(
        user.id,
        { user_metadata: { ...user.user_metadata, is_admin: true } }
    )

    if (updateError) {
        console.error('Error updating user:', updateError.message)
        return
    }

    console.log('Success! User is now an admin.')
    console.log('Metadata:', data.user.user_metadata)
}

grantAdmin('nickboost8@gmail.com')
