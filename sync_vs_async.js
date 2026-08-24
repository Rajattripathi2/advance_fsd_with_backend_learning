const fs = require('fs')
const path = require('path')

console.log("====== Synchro");

function syncWork(name, iterations){
    for(let i=0;i<iterations;i++){
        // busy work to simulate sync CPU work
        const x = i*i
    }
    console.log(name + ' done')
}

syncWork('Sync task', 1e6)

console.log('====== Asynchro')

// setTimeout demonstrates callback-based async
console.log('Start setTimeout')
setTimeout(()=> console.log('setTimeout callback'), 50)
console.log('After setTimeout call')

// Promise-based async
const asyncPromise = () => new Promise(resolve => setTimeout(()=> resolve('Promise resolved'), 30))
asyncPromise().then(res => console.log(res))
console.log('After promise started')

// async/await (top-level wrapper)
;(async function(){
    const res = await asyncPromise()
    console.log('Awaited:', res)
})()

// fs sync vs async read
const file = path.join(__dirname, 'sync_vs_async.js')
console.log('Sync read start')
const txt = fs.readFileSync(file, 'utf8')
console.log('Sync read length', txt.length)
console.log('Async read start')
fs.readFile(file, 'utf8', (err, data) => {
    if (err) throw err
    console.log('Async read length', data.length)
})
