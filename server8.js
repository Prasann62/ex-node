 let mypromise = new Promise((myResolve, myreject) => {
    setTimeout(()=>{
        myResolve('ila');
    },2000)
    
})

 mypromise.then((name)=>{
    return 'name:'+name;
 }).then((name)=>{
    console.log(name);
 })
 .catch(()=>{
    console.log('failed');
 })