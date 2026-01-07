(async ()=>{
  try {
    const res = await fetch('http://localhost:8080/api/jobs');
    console.log('status', res.status);
    const text = await res.text();
    try {
      const data = JSON.parse(text || 'null');
      console.log('body', JSON.stringify(data, null, 2));
    } catch (e) {
      console.log('body', text);
    }
  } catch (e) {
    console.error('err', e.message);
    process.exit(1);
  }
})();
