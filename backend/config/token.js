import jwt from 'jsonwebtoken';

export const gentoken=async (userId) => {

    try{
        let token = await jwt.sign({ userId }, process.env.JWT_secret,{expiresIn:"7d"} )


    }
    catch (error) {

        console.error("Error generating token:", error);

    }

}