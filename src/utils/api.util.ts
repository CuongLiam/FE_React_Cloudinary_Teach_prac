export const ApiUtil = {
    writeQuery: (query: any) => {
        console.log("query", query)
        let resultStr = ``;
        for(let key in query) {
            if(query[key] == "") {
               continue; 
            }
            resultStr += `${key}=${query[key]}&`
        }

        return resultStr.slice(0, resultStr.length - 1)
    }
}