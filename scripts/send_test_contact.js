(async ()=>{
  const fetch = require('node-fetch');
  try{
    const res = await fetch('http://localhost:5000/api/contact',{
      method:'POST',
      headers:{'content-type':'application/json'},
      body: JSON.stringify({ full_name: 'Auto Test', email: 'auto@test.com', service_interested: 'app-development', project_details: 'testing email save' })
    })
    console.log('STATUS', res.status, await res.text())
  }catch(e){console.error('ERR',e.message)}
})();
