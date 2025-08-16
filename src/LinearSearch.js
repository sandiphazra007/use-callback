import React from "react";

export default function LinearSearch(arr,target) {
 for (let i = 0; i< arr.length - 1; i++){
    if(target === arr[i]){
        return console.log("Element found in index:",i);
    }
    else console.log("Element not found.");
 }
}

LinearSearch([2,12,3,56,78,9,11],78);