const express = require ('express');// requre -> module(express) import 
const app = express();

app.use(express.urlencoded({extended: true}));
app.get('/',function(req ,res){
    res.sendFile (__dirname + '/index.html');
});

app.post("/login", function(req,res)
{
    var name = req.body.name;
    var roll = req.body.roll;
    var department = req.body.department;

    res.send(
        "<h1>Name:"+name+"</h1>"+
        "<p>Roll:"+roll+"</p>"+
        "<p>Department:"+department+"</p>"
    );

})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})