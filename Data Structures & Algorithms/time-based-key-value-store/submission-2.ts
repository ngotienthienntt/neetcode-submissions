class TimeMap {
    // what is timestamp_prev?
    //
    keyStore
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        let arrValue = this.keyStore.get(key)
        if(arrValue){
            arrValue.push({value, timestamp})
            this.keyStore.set(key, arrValue)
        }else{
            this.keyStore.set(key, [{value, timestamp}])
        }
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {
        let arrValue = this.keyStore.get(key)

        if(arrValue){
            let l = 0
            let r = arrValue.length - 1
            let value = ""

            while(l <= r){
                let mid = Math.floor((l + r) / 2)

                let valueObj = arrValue[mid]

                if(valueObj?.timestamp <= timestamp){
                    value = valueObj?.value
                    l = mid + 1
                }else{
                    r = mid - 1
                }
            }

            return value
        }else{
            return ""
        }
    }
}
