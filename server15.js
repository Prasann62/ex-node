 let mypromise = new Promise((myresolve, myreject) => {
     myReject();
})

mypromise.then(()=>{
    console.log('success');
 }).catch(()=>{
    console.log("failed");
 })