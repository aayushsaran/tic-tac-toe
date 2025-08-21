const x=document.getElementById('div2');
const k=document.querySelector('p');
let p=1;
let winner =[[1,2,3],[4,5,6],[7,8,9],[1,4,7],[2,5,8],[3,6,9],[3,5,7],[1,5,9]];
let arr = ['a','b','c','d','e','f','g','h','i','j'];
function chk(arr)
{
    for(let [a1,a2,a3] of winner)
    {
        if(arr[a1]===arr[a2] && arr[a1]===arr[a3])
        {
            return true;
        }
    }
    return false;
}
let cnt =0;
const kkt =(event)=>
{  
    const ele= event.target;   
    if(arr[ele.id]!='X'&& arr[ele.id]!='O') 
    {
        cnt++;
    if(p)
    {
        ele.innerHTML='X';
        p=0;
        arr[ele.id]='X';
        if(chk(arr))
        {
            k.innerHTML='X is winner';
            x.removeEventListener('click' , kkt);
            return ;
        }
    }
    else
    {
        ele.innerHTML='O';
        p=1;
        arr[ele.id]='O';
        if(chk(arr)) 
        {
            k.innerHTML='O is winner';
            x.removeEventListener('click' , kkt);
            return ;
        }
    }
    if(cnt==9)
    {
        k.innerHTML='DRAW';
        return ;
    }
}
}

x.addEventListener('click' ,kkt )

const y=document.getElementById('bu1');

y.addEventListener('click' , ()=>
{
    const m = document.querySelectorAll('.con');
    m.forEach((div)=>
    {
        div.innerHTML ="";
    })
    k.innerHTML="Winner yet to decide";
    arr = ['a','b','c','d','e','f','g','h','i','j'];
    p=1;
    cnt=0;
    x.addEventListener('click' ,kkt)

})
