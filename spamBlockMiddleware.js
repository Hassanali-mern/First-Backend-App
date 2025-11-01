import express from 'express' ;

let blockIps = [];
let requests = [];


let middleWare = (req, res, next) => {
    console.log(`Api hit by ${req.ip}`)
    if (!blockIps.some(ip => req.ip === ip)) {
        if (requests.some(request => request.ip === req.ip)) {
            if (requests.find(request => request.ip === req.ip).count > 9) {
                blockIps.push(req.ip)
            }
            console.log(`this is ${requests.find(request => request.ip === req.ip).count} request by this IP`)
            requests.push({ ip: req.ip, count: requests.find(request => request.ip === req.ip).count++ })
        } else {
            requests.push({ ip: req.ip, count: 1 })
            console.log("this is first request by this IP !")
            console.log(req.ip)
        }
        next()
    } else {
        res.send('<h1>you are blocked</h1>')
    }
}

export default middleWare
