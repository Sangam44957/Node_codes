const myPromise = new Promise((resolve, reject) =>{
    const success = true;
    if(success){
        resolve("Successful")
    }
    else{reject("failed")}
})
myPromise.then((message) => {
    console.log(message)
}).catch((error)=>{
    console.log(error)
})