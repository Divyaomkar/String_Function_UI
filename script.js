const input = document.querySelector("#inputSpace")
const str = input.value

function length()
{
    let length = document.getElementById("len")
    length.style.fontFamily = "cursive" 
    length.innerHTML = `<br><br>${(input.value).length}`
}

function uCaseAndLCase()
{
    let uc = document.getElementById("uCase")
    uc.style.fontFamily = "cursive"
    uc.innerHTML = `<br><br>${(input.value).toUpperCase()}`
    
    let lc = document.getElementById("lCase")
    lc.style.fontFamily = "cursive"
    lc.innerHTML = `<br><br>${(input.value).toLowerCase()}`
}

function midChar()
{
    let mchar = document.getElementById("mChar")
    mchar.style.fontFamily = "cursive"
    
    if((input.value).includes(' ') || ((input.value).length == 2))
    {
        mchar.innerHTML = `<br><br>NA`
    }

    else
    {
        let middle = (input.value).length / 2
        if(((input.value).length) % 2 === 0)
        {
            mchar.innerHTML = `<br><br>${(input.value)[middle-1]}${(input.value)[middle]}`
        }
        else
        {
            let floor = Math.floor(middle)
            mchar.innerHTML = `<br><br>${(input.value)[floor]}`
        }
    }
}

function totalWords()
{
    var spaceCount = 0
    for(const i of (input.value))
    {
        if(i == ' ')
        {
            spaceCount++
        }
    }

    let twords = document.getElementById("totalWords")
    twords.style.fontFamily = "cursive"
    twords.innerHTML = `<br><br>${(Number(spaceCount)+1)}`
    return spaceCount
}

function ovlCountAndConCount()
{
    var conCount = 0
    var ovlCount = 0 
    for(const i of (input.value))
    {
        if((i >= 'a' && i <= 'z') || (i >= 'A' && i <= 'Z'))
        {
            switch(i)
            {
                case 'A':
                case 'a':  
                case 'E':
                case 'e':
                case 'I':
                case 'i':
                case 'O':
                case 'o':
                case 'U':
                case 'u':ovlCount++; break;
                default:  conCount++;
            }
        }
    }

    let vCount = document.getElementById("vCount")
    vCount.style.fontFamily = "cursive"
    vCount.innerHTML = `<br><br>${ovlCount}`
    console.log(ovlCount)

    let cCount = document.getElementById("cCount")
    cCount.style.fontFamily = "cursive"
    cCount.innerHTML = `<br><br>${conCount}`
}

function camelCase(spaceCount)
{

    let cCase = document.getElementById("cCase")
    cCase.style.fontFamily = "cursive"
    if(spaceCount === 0)
    {
        cCase.innerHTML = `<br><br>${(input.value).toLowerCase()}`
    }
    else
    {
       const words = (input.value).toLowerCase().split(' ').filter(w => w.length > 0);
        const camelCased = words
        .map((word, i) =>
            i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1))
        .join('');
        cCase.innerHTML = `<br><br>${camelCased}`;
    }
}

var submit = document.getElementById("do")

submit.addEventListener("click",()=>{
    length()
    uCaseAndLCase()
    midChar()
    let spaceCount = totalWords()
    ovlCountAndConCount()
    camelCase(spaceCount)
})
