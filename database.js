const {MongoClient} =require('mongodb');

const url = "mongodb+srv://Venkat:namastenodejs@cluster0.wxmazht.mongodb.net/"

const client = new MongoClient(url);

const dbName = "mongo";

async function createConnection(){
    //connect to mongodb server
    await client.connect();
    //connect to database
    const db = client.db(dbName);
    const collection = db.collection("user");
    const findResult = await collection.find({}).toArray();
    console.log('Found documents =>', findResult);


    const data = {name:"Venkat Sai", age:24, city:"Hyderabad"};
    // const insertResult = await collection.insertOne(data);
    // console.log('Inserted documents =>', insertResult);  
    const findAllVenkat = await collection.find({fullName:"Venkat"}).toArray();
    console.log('Found Venkat documents =>', findAllVenkat);
    return "done"; 
}

createConnection().then(console.log).catch(console.error).finally(()=>client.close());
