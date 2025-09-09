export default async function SSG(){
    const res = await fetch(" https://jsonplaceholder.typicode.com/posts?_limit=5",{
        next : {revalidate: 60 }
    } )

    const posts = await res.json()
    return (
        <div>
         <h1 className="font-bold text-2xl text-center p-2 mt-2"> This is Static Side Generation</h1>   
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6 p-5"> 
         {posts.map(posts => (
            <div key={posts.id} className="p-4 mt-5 bg-red-200 ">
                <h1 className="p-4"> Title :{posts.title}</h1>
                <h1 className="p-4"> Body : {posts.body}</h1>
                 </div>
         ))}
        </div>
        </div>
    )
}