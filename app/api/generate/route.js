import clientPromise from "@/lib/mongodb"

export async function POST(request) {
    const body = await request.json()
    const client = await clientPromise;
    const db = client.db("shortLinks")
    const collection = db.collection("url")

    const doc = await collection.findOne({shortUrl: body.shortUrl})
    if(doc){
        return Response.json({ message: 'short url not available', success:false, error:true })
    }

    const result = await collection.insertOne({
        url:body.url,
        shortUrl:body.shortUrl
    })

    return Response.json({ message: 'finished', success:true, error:false })
  }