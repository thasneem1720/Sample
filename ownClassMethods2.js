class myArray{
    #item;

    constructor(...value){
        this.#item = value
        this.length = value.length;
    }
     read(){
        return this.#item;
    }
    myReverse(){
        let new_array = [];
        for(let i=this.#item.length;i>0;i--){
            new_array[this.#item.length-i] = this.#item[i-1]
        }
        this.#item = new_array
        return this.#item;
    }
    mytoReversed(){
        let new_array = [];
        for(let i=this.#item.length;i>0;i--){
            new_array[this.#item.length-i] = this.#item[i-1]
        }
        return new_array;
    }

   
    myjoin(value){
        let myarray = this.#item;
        let mystring = "";
        for(let i=0;i<myarray.length;i++){
            if(i==myarray.length-1 && myarray[i]!=(undefined && null)){
                mystring+= myarray[i]
            }
            else if(value == undefined && myarray[i]!=(undefined && null)){
                mystring+=myarray[i]+","
            }
            else if(value != undefined && myarray[i]!=(undefined && null)){
                mystring += myarray[i]+value
            }
        }
        return mystring
    }

    myreduceRight(callback,initial_value){
        let reversedarray = [];
        console.log(this.#item)
        // console.log(reversedarray)
        for(let i=this.#item.length;i>0;i--){
            reversedarray[this.#item.length-i] = this.#item[i-1]
            // console.log(this.#item.length-i)
            console.log(reversedarray)
        }
        // let int_val = initial_value
        if(initial_value == undefined){
            var int_val = reversedarray[0]
            for (let i = 0; i < reversedarray.length; i++) {
            int_val  = callback(int_val,reversedarray[i], i, reversedarray)
            console.log(reversedarray)
            
            }
        }
        else{
            for (let i = 0; i < reversedarray.length; i++) {
            int_val  = callback(int_val,reversedarray[i], i, reversedarray)
            console.log(reversedarray)
            
            }
        }
       
        console.log(initial_value)
        return int_val

    }

    myReduce(callback,initial_value){
        let int_val = initial_value
        for (let i = 0; i < this.#item.length; i++) {
            int_val  = callback(int_val,this.#item[i], i, this.#item)
            
        }
        return int_val

    }




}

// const numbers = [1, 2, 3, 4]
const numbers = new myArray(1, 2, 3, 4)
// numbers.myReverse();
console.log(numbers. myreduceRight((acc, curr) => acc - curr))
// console.log(numbers.read())