const { Token } = require("../models");

const authMiddleware = async(req, res, next) => {
    const token = req.headers.authorization?.replace("Bearer", "") || null;
    if(!token){
        return res.json({msg: "please provide authorization token"});
    }

    const istokenExist = await Token.findOne({
        where: {
            token: token,
        },
    });

    if(!isTokenExist){
        return res.json({msg: "You are not authorize for accessing the data"});
    }

    next();
};

module.exports = {
    authMiddleware
}