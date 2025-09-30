import Profile from '../models/Profile.js';

class ProfileController {
  static async getProfile(req, res) {
    const profile = await Profile.findOne({ userId: req.user.userId });
    console.log(req.user.userId);
    if (!profile) return res.status(404).send('Profile not found');
    res.send(profile);
  }

  static async createProfile(req, res) {
    const { firstName, lastName, age } = req.body;
    const existingProfile = await Profile.findOne({ userId: req.user.userId });
    if (existingProfile) return res.status(400).send('Profile already exists');

    const profile = new Profile({ userId: req.user.userId, firstName, lastName, age });
    await profile.save();
    res.status(201).send('Profile created');
  }

  static async updateProfile(req, res) {
    const { firstName, lastName, age } = req.body;
    const profile = await Profile.findOneAndUpdate(
      { userId: req.user.userId },
      { firstName, lastName, age },
      { new: true }
    );
    if (!profile) return res.status(404).send('Profile not found');
    res.send('Profile updated');
  }
}
export default ProfileController

