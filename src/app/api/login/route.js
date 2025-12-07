export async function POST(req) {

  console.log("in the login api page")

  // get the values that were sent across to us
  const body = await req.json()
  const email = body.email
  const password = body.password

  // =================================================
  const { MongoClient } = require('mongodb');

  const url = 'mongodb+srv://admin:pass@task5.vfmocfc.mongodb.net/?appName=Task5';
  const client = new MongoClient(url);

  const dbName = 'app'; // database name

  await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection('users'); // collection name

  const findResult = await collection.findOne({ 
    email: email, 
    password: password 
  });

  console.log('Found user =>', findResult);

  let valid = false
  let accType = null

  if(findResult){
    valid = true;
    accType = findResult.acc_type;
    console.log("login successful")
  } else {
    valid = false;
    console.log("login failed")
  }

  //==========================================================

  // at the end of the process we need to send something back
  return Response.json({ success: valid, acc_type: accType })
}
