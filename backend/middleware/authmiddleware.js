
import jwt from 'jsonwebtoken'
import { decode } from 'punycode'

export function Authmiddleware(req,res,next){





if(req.cookies){
    const decoded  = jwt.verify(req.cookies.jwt_token,'suhasmk@#779')
console.log(decoded)
    req.user = decoded   
       next()
}else{
    res.status(404).json({
        message:"The session is Revoked",
        successs:false
    })
}


}