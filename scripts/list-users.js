require('dotenv').config({ path: '.env.local' });
var url = process.env.NEXT_PUBLIC_SUPABASE_URL;
var key = process.env.SUPABASE_SERVICE_ROLE_KEY;

fetch(url + '/rest/v1/profiles?select=id,email,full_name,role,is_client,created_at&order=created_at.desc', {
  headers: { Authorization: 'Bearer ' + key, apikey: key }
}).then(function(r) {
  if (r.status !== 200) {
    console.log('Status: ' + r.status + ' - Supabase aun no listo');
    return r.text().then(function(t) { console.log(t.slice(0, 100)); });
  }
  return r.json().then(function(profiles) {
    profiles.forEach(function(p) {
      console.log(p.email + '  |  role=' + p.role + '  |  client=' + p.is_client + '  |  name=' + (p.full_name || '-'));
    });
    console.log('---');
    console.log('Total: ' + profiles.length + ' usuario(s)');
  });
}).catch(function(e) { console.error('Error: ' + e.message); });
