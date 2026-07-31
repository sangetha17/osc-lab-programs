<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Electricity Bill</title>
</head>
<body>
   
<form method="post">
    Enter Units Consumed:
    <input type="number" name="units" required/>
    <input type="submit" value="calculate"/>

</form>
<?php
if(isset($_POST['units']))
    {
        $units=$_POST['units'];
        if($units<=100){
            $bill_amt=$units*5;
        }
        else if($units<=200){
            $bill_amt=((100*5)+($units-100)*7);
        }
        elseif($units<=300){
             $bill_amt=((100*5)+($units-100)*10);
        }
        else{
            $bill_amt=((100*5)+(100*7)+($units-200)*10);
        }
       
        echo "<h1>Total bill amount" .$bill_amt."</h1>";
        
    }
    ?>
    </body>
</html>

