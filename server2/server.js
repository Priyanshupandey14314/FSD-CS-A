import http from 'http';
const port=4005;
const server = http.createServer((req,res)=>{
    const url = req.url;
    const method = req.method;
    if(url=="/users" && method =='GET'){
        res.statusCode=200;
        res.end("List of users");
    }
    else if(url=="/createUser" && method=="POST"){
        res.statusCode=200;
        res.end("Create User");
    }
    else if(url.startsWith("/users/") && method=="GET"){
        res.statusCode=200;
        res.end("Search User");
    }
    else{
        res.statusCode = 404;
        res.end("Error page");
    }
})
server.listen(port,()=>{

    
    console.log("Server is running on port"+port);
})
