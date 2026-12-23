const MongoClient = require('mongodb').MongoClient
const assert = require('assert')

//Connection URL
const url = 'mongodb://localhost:27017'

//Database Name
const dbName = 'myproject'

//use connect method to connect to the server
MongoClient.connect(url).then(function (client) {
    console.log("Connected successfully to the server")

    const db = client.db(dbName)

    insertDocuments(db, function () {
        findDocuments(db, function () {
            updateDocument(db, function () {
                removeDocument(db, function () {
                    indexCollection(db, function(){
                    client.close()
                    })
                })
            })
        })
    })
})

const insertDocuments = function (db, callback) {
    //Get the documents collection
    const collection = db.collection('documents')
    //insert some documents
    collection.insertMany([
        { a: 1 }, { a: 2 }, { a: 3 }
    ]).then(function (result) {
        assert.equal(3, result.insertedCount)
        console.log("inserted 3 documents into the collection")
        callback(result)
    })
}

const findDocuments = function (db, callback) {
    //Get the documents collection
    const collection = db.collection('documents')
    //Find some documents
    collection.find({ 'a': 3 }).toArray().then(function (docs) {
        console.log("Found the following records")
        console.log(docs)
        callback(docs)
    })
}

const updateDocument = function (db, callback) {
    // Get the documents collection
    const collection = db.collection('documents');
    // Update document where a is 2, set b equal to 1
    collection.updateOne({ a: 2 }
        , { $set: { b: 1 } }).then(function (result) {
            assert.equal(1, result.matchedCount);
            console.log("Updated the document with the field a equal to 2");
            callback(result);
        });
}

const removeDocument = function (db, callback) {
    const collection = db.collection('documents')
    //delete document where a is 3
    collection.deleteOne({ a: 3 }).then(function (result) {
        assert.equal(1, result.deletedCount)
        console.log("Removed the document with the field a equal to 3")
        callback(result)
    })
}

const indexCollection = function(db,callback){
    db.collection('documents').createIndex(
        {"a":1}
    ).then(function(results){
        console.log(results)
        callback()
    })
}