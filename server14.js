let mypromise = new Promise((myResolve, myreject) => {
    myResolve();
})


 mypromise.then(()=>{
    console.log('success');
 }).catch(()=>{
    console.log("failed");
 })