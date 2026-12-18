class myString{
    #item;

    constructor(value){
        this.#item = value
        this.length = value.length;
    }
    read(){
        return this.#item;
    }
    myConcat(...value){
        let mystring = this.#item;
            for(let i=0;i<value.length;i++){
                for(let j=0;j<value[i].length;j++){
                    mystring += value[i][j];
                }
            }
        return mystring;
    }
    mySpilt(value){
        let mystring = this.#item;
        let myarray = [];
        let subStr = "";
        if(value.length == 1){
            for(let i=0;i<mystring.length;i++){
                if(i==mystring.length-1){
                    subStr+=mystring[i];
                    myarray.push(subStr)
                }
                if(mystring[i] != value){
                    subStr+=mystring[i];
                }
                else if(mystring[i] == value){
                    myarray.push(subStr)
                    subStr = "";
                }
                
            }

        }
        return myarray;
    }

    mytrimstart(){
        let mystring = this.#item;
        let final = "";
        let flag = false;
        for(let i=0;i<mystring.length;i++){
            if(mystring[i] != " "){
                flag = true
            }
            if(flag == true){
                final+=mystring[i];
            }
        }
        return final;
    }

    mytrimend(){
        let mystring = this.#item;
        let final = "";
        let flag =false;
        let ans = "";
        for(let i=mystring.length-1;i>=0;i--){
            // console.log(i)
             if(mystring[i] != " "){
                flag = true
            }
            if(flag === true){
                final+=mystring[i];
                // console.log(mystring[i])
            }
        }
        // console.log(final)
        for(let i=final.length-1;i>=0;i--){
            ans+=final[i];
        }
        return ans;
    }
    mypadend(...value){
        // console.log(value.length)
        let myvalue = this.#item;
        let mystring = myvalue+"";
        // console.log(value[1].length)
        if(value[0] != null && typeof(value[0]) == "number" && value.length <= 2){
            if(value.length == 1){
                for(let i=0;i<myvalue.length-value.length;i++){
                    mystring+=" "
                }
            }
            if(value.length == 2){
                // console.log(value[0]-myvalue.length)
                for(let i=0;i<value[0]-myvalue.length;i++){
                    mystring+=value[1][i%value[1].length]
                    // console.log("value.length",value[1].length,"myvalue.length",myvalue.length)
                    // console.log(i%value[1].length)
                }
            }
        }
        else{
            return "bad input";
        }
        return mystring;
    }

    
  
}

// const message = new ownClassMethods("The q,uick brown fox jumps over the lazy dog");
let schools = new myString('Item');
// numbers.myReverse();
console.log(schools.mypadend(10,"123"),"hrllo")

// let schools = "World";
// console.log(message. mySpilt(","))