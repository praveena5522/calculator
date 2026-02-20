function calc(a){
            document.getElementById('res').value+=a
        }
        function clear1(){
            document.getElementById("res").value =""
        }
        function resul(){
            let a =document.getElementById('res').value
            let b = eval(a)
            document.getElementById('res').value = b
            
        }
        function back(){
            let a=document.getElementById('res').value 
            document.getElementById('res').value = a.slice(0,-1)
        }