require('dotenv').config({ path: '.env.local' });
var url = process.env.NEXT_PUBLIC_SUPABASE_URL;
var key = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function main() {
  console.log('Creating test user: testuser@test.com / test123password');

  var createRes = await fetch(url + '/auth/v1/admin/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + key,
      apikey: key,
    },
    body: JSON.stringify({
      email: 'testuser@test.com',
      password: 'test123password',
      email_confirm: true,
      user_metadata: { full_name: 'Test Admin' },
    }),
  });

  var userId;

  if (createRes.ok) {
    var userData = await createRes.json();
    userId = userData.id;
    console.log('User created:', userId);
    await new Promise(function(r) { setTimeout(r, 3000); });
  } else {
    var errData = await createRes.json();
    console.log('Create response:', JSON.stringify(errData));
    if (errData.msg && errData.msg.includes('already been registered')) {
      console.log('User already exists, looking up...');
      var listRes = await fetch(url + '/auth/v1/admin/users?page=1&per_page=100', {
        headers: { Authorization: 'Bearer ' + key, apikey: key },
      });
      var listData = await listRes.json();
      var existing = listData.users && listData.users.find(function(u) { return u.email === 'testuser@test.com'; });
      if (existing) {
        userId = existing.id;
        console.log('Found user:', userId);
      } else {
        console.error('Could not find existing user');
        process.exit(1);
      }
    } else {
      console.error('Error creating user:', JSON.stringify(errData));
      process.exit(1);
    }
  }

  // Make the user admin
  var updateRes = await fetch(url + '/rest/v1/profiles?id=eq.' + userId, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + key,
      apikey: key,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ role: 'admin' }),
  });

  if (updateRes.ok) {
    console.log('SUCCESS: testuser@test.com is now admin');
    console.log('Login: testuser@test.com / test123password');
  } else {
    var errText = await updateRes.text();
    console.error('Error setting admin role:', errText);
  }

  // Verify
  var verifyRes = await fetch(url + '/rest/v1/profiles?select=id,email,role,full_name&order=created_at.desc', {
    headers: { Authorization: 'Bearer ' + key, apikey: key },
  });
  var profiles = await verifyRes.json();
  console.log('\nAll profiles:');
  profiles.forEach(function(p) {
    console.log('  ' + p.email + ' | role=' + p.role + ' | name=' + (p.full_name || '-'));
  });
}

main().catch(console.error);
