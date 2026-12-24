const getCurrentUser=async (req, res) => {
  try {
    return res.status(200).json(req.user)
} catch (error) {
      return res.status(500).json({message: `Get current User Error, ${error}`})
  }
}

export default getCurrentUser