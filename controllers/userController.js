import users from "../models/users.js";

export const getAllUsers =(req, res) => {
    try{
        // kun may user
        if (users.length === 0){
            return res.status(404).json({message: "No user found!"});
        }
        res.status(200).json(users);
    }
    catch (error){
        res.status(500).json({message: "Server error"});
    }
};

export const getUserById = (req, res) => {
    try{
        const { id } = req.params;
        const user = users.find((b) => b.id === parseInt(id));
    
    if(!user){
    return res.status(404).json({message: "User not found"});
    }
    res.status(200).json(user);
     } catch (error){
        res.status(500).json({message: "Server Error"});
    }
};

export const getbyEmail = (req, res) => {
  try {
    const { email } = req.params;

    const filteredUsers = users.filter(
      (b) => b.email.toLowerCase() === email.toLowerCase()
    );
    if (filteredUsers.length === 0) {
      return res.status(404).json({ message: "No user found for this email" });
    }
    res.status(200).json(filteredUsers);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

