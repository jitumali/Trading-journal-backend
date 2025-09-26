import User from "../Models/UserModel.js";

export const GetCurrentUser = async (req, res) => {
  try {
    const user = await User.findById({ _id: req.user.id })
      .select("-password")
      .lean();

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      ...user,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const UpdateUserController = async (req, res) => {
  try {
    const { name, email } = req.body;
    const { _id } = req.params;

    const updatedUser = await User.findByIdAndUpdate(
      _id,
      {
        name,
        email,
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
