const contactService = require('../services/contactService');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
const submitContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Please provide all fields' });
    }

    const newContact = await contactService.saveContactMessage({ name, email, message });

    res.status(201).json({
      success: true,
      data: newContact,
      message: 'Message sent successfully!',
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message || 'Server Error' });
  }
};

module.exports = {
  submitContactForm,
};
